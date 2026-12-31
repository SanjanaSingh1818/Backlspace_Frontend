/**
 * Workspace images are uploaded straight to Cloudinary and were being rendered
 * at their original resolution - often a multi-megabyte camera file behind a
 * 300px card. Cloudinary can resize and re-encode on the fly, so we rewrite the
 * delivery URL instead of shipping the master file to every visitor.
 */

const CLOUDINARY_UPLOAD_MARKER = "/image/upload/";

const isCloudinaryUrl = (url: string) =>
  url.includes("res.cloudinary.com") && url.includes(CLOUDINARY_UPLOAD_MARKER);

/** Transformations already present in the stored URL, so we don't double them up. */
const stripExistingTransforms = (tail: string) => {
  const firstSegment = tail.split("/")[0] ?? "";
  const looksLikeTransform =
    firstSegment.includes(",") &&
    /(^|,)(w_|h_|c_|q_|f_|dpr_|g_|e_|ar_)/.test(firstSegment);
  return looksLikeTransform ? tail.slice(firstSegment.length + 1) : tail;
};

export type CloudinaryOptions = {
  /** Target display width in CSS pixels. */
  width: number;
  /** Target display height; omit to keep the original aspect ratio. */
  height?: number;
};

/**
 * Returns a width-constrained, auto-format, auto-quality delivery URL.
 * Non-Cloudinary URLs (manually pasted image_url values) pass through as-is.
 */
export function cloudinaryUrl(url: string | undefined, { width, height }: CloudinaryOptions): string {
  if (!url || !isCloudinaryUrl(url)) return url ?? "";

  const [base, tail] = url.split(CLOUDINARY_UPLOAD_MARKER);
  if (!tail) return url;

  const transforms = [
    `w_${Math.round(width)}`,
    height ? `h_${Math.round(height)}` : null,
    height ? "c_fill" : "c_limit",
    height ? "g_auto" : null,
    "f_auto",
    "q_auto:good",
  ]
    .filter(Boolean)
    .join(",");

  return `${base}${CLOUDINARY_UPLOAD_MARKER}${transforms}/${stripExistingTransforms(tail)}`;
}

/**
 * Builds a srcSet so phones download a phone-sized image and desktops a
 * desktop-sized one, rather than everyone getting the largest variant.
 */
export function cloudinarySrcSet(
  url: string | undefined,
  widths: number[],
  aspectRatio?: number
): string | undefined {
  if (!url || !isCloudinaryUrl(url)) return undefined;

  return widths
    .map((width) => {
      const height = aspectRatio ? Math.round(width / aspectRatio) : undefined;
      return `${cloudinaryUrl(url, { width, height })} ${width}w`;
    })
    .join(", ");
}
