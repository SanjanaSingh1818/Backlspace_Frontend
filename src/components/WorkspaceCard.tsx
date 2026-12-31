import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { cloudinarySrcSet, cloudinaryUrl } from "../lib/cloudinaryImage";
import { locationName } from "../lib/locations";

interface Workspace {
  _id: string;
  title: string;
  description: string;
  image_url: string;
  price: number;
  discount?: number;
  pricing_type: "per_hour" | "per_day" | "per_month";
  location?: string;
  cta_text: string;
  cta_url: string;
}

interface WorkspaceCardProps {
  workspace: Workspace;
  onCtaClick?: () => void;
  /** Cards above the fold should load eagerly; the rest stay lazy. */
  priority?: boolean;
  /** Show which branch this workspace belongs to. */
  showLocation?: boolean;
}

// The card image is ~300px on mobile and ~400px in a 3-up desktop grid.
const IMAGE_WIDTHS = [320, 480, 640, 800];
const IMAGE_ASPECT = 4 / 3;

export default function WorkspaceCard({
  workspace,
  onCtaClick,
  priority = false,
  showLocation = false,
}: WorkspaceCardProps) {
  const discount = workspace.discount ?? 0;
  const hasDiscount = discount > 0;
  const discountedPrice = hasDiscount
    ? workspace.price - (workspace.price * discount) / 100
    : workspace.price;

  const pricingLabelMap: Record<Workspace["pricing_type"], string> = {
    per_hour: "/hour",
    per_day: "/day",
    per_month: "/month",
  };

  const pricingLabel = pricingLabelMap[workspace.pricing_type] || "";

  const imageSrc = cloudinaryUrl(workspace.image_url, { width: 640, height: 480 });
  const imageSrcSet = cloudinarySrcSet(workspace.image_url, IMAGE_WIDTHS, IMAGE_ASPECT);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Discount Badge */}
      {hasDiscount && (
        <div className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 bg-gradient-to-r from-black/80 to-[#F66A13] text-white px-2 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold shadow-lg">
          {discount}% OFF
        </div>
      )}

      {/* Image Section */}
      <div className="relative h-28 sm:h-64 overflow-hidden rounded-t-2xl bg-gray-100 group">
        <img
          src={imageSrc}
          srcSet={imageSrcSet}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 45vw"
          alt={workspace.title}
          width={640}
          height={480}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "low"}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-6">
        {/* Title */}
        <h3 className="text-sm sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-[#F66A13] transition-colors">
          {workspace.title}
        </h3>

        {showLocation && (
          <p className="mb-2 flex items-center gap-1 text-xs text-gray-500">
            <MapPin className="h-3 w-3 shrink-0 text-[#F66A13]" />
            {locationName(workspace.location)}
          </p>
        )}

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {workspace.description}
        </p>

        {/* Pricing */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
          <div>
            <p className="text-sm text-gray-500">Starting from</p>
            <div className="flex items-baseline gap-2 max-sm:flex-wrap max-sm:gap-x-1 max-sm:gap-y-0">
              {hasDiscount && (
                <span className="text-sm text-gray-400 line-through">
                  &#8377;{workspace.price.toLocaleString()}
                </span>
              )}
              <span className="text-lg sm:text-2xl font-bold text-gray-900">
                &#8377;{discountedPrice.toLocaleString()}
              </span>
              <span className="text-sm text-gray-500">{pricingLabel}</span>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <a
          href={workspace.cta_url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onCtaClick}
          className="w-full block bg-gradient-to-r from-black/80 to-[#F66A13] hover:from-[#F66A13] hover:to-[#EC6009] text-white font-semibold min-h-11 py-3 px-2 text-xs sm:min-h-0 sm:px-6 sm:text-base rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-xl"
        >
          {workspace.cta_text || "Learn More"}
          <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      {/* Border Animation */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#F77626] rounded-2xl transition-colors duration-300 pointer-events-none"></div>
    </motion.div>
  );
}
