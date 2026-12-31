import { apiBaseUrl } from "../../../lib/apiBase";
import { authHeader } from "../../../lib/adminAuth";
import { LOCATIONS, DEFAULT_LOCATION_ID, normalizeLocation } from "../../../lib/locations";
import { cloudinaryUrl } from "../../../lib/cloudinaryImage";
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { Upload, X } from "lucide-react";

export default function EditWorkspace() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    discount: "",
    pricing_type: "per_day",
    location: DEFAULT_LOCATION_ID as string,
    cta_text: "Book Now",
    cta_url: "#",
    image_url: "",
    is_active: false,
  });

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch workspace
  useEffect(() => {
    const fetchWorkspace = async () => {
      try {
        const res = await axios.get(
          `${apiBaseUrl}/api/workspaces/${id}`
        );

        setFormData({
          title: res.data.title,
          description: res.data.description,
          price: res.data.price,
          discount: res.data.discount,
          pricing_type: res.data.pricing_type,
          location: normalizeLocation(res.data.location),
          cta_text: res.data.cta_text,
          cta_url: res.data.cta_url,
          image_url: res.data.image_url,
          is_active: Boolean(res.data.is_active),
        });
      } catch (error) {
        setMessage("Failed to load workspace details.");
      } finally {
        setLoading(false);
      }
    };

    fetchWorkspace();
  }, [id]);

  // Handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    const value =
      target instanceof HTMLInputElement && target.type === "checkbox"
        ? target.checked
        : target.value;

    setFormData((previous) => ({ ...previous, [target.name]: value }));
  };

  // Trigger file input
  const handleReplaceClick = () => {
    fileInputRef.current?.click();
  };

  // Handle image select
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Submit update
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("price", formData.price);
      data.append("discount", formData.discount || "0");
      data.append("pricing_type", formData.pricing_type);
      data.append("location", formData.location);
      data.append("is_active", String(formData.is_active));
      data.append("cta_text", formData.cta_text);
      data.append("cta_url", formData.cta_url);

      if (image) {
        data.append("image", image); // ✅ replace
      }

      const res = await axios.put(
        `${apiBaseUrl}/api/workspaces/${id}`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            ...authHeader(),
          },
        }
      );

      if (res.status === 200) {
        setMessage("✅ Workspace updated successfully!");
        setTimeout(() => navigate(-1), 1500);
      }
    } catch (error: any) {
      setMessage("Failed to update workspace.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading workspace details...
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8 relative"
      >
        {/* Close */}
        <button
  onClick={() => navigate(-1)}
  className="absolute top-4 right-4 text-gray-500 hover:text-[#F66A13]"
>
  <X />
</button>


        <h2 className="text-3xl font-bold text-center mb-6">
          Edit <span className="text-[#F66A13]">Workspace</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />

          {/* Description */}
          <textarea
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />

          {/* IMAGE SECTION */}
          <div>
            <label className="block font-semibold mb-2">Workspace Image</label>

            <img
              src={
                preview
                  ? preview
                  : cloudinaryUrl(formData.image_url, { width: 480, height: 360 })
              }
              alt="Workspace"
              className="h-36 rounded-lg object-cover mb-3"
            />

            <button
              type="button"
              onClick={handleReplaceClick}
              className="flex items-center gap-2 px-4 py-2 border rounded-lg text-sm hover:bg-gray-100"
            >
              <Upload size={16} /> Replace Image
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          {/* Price */}
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />

          {/* Discount */}
          <input
            type="number"
            name="discount"
            value={formData.discount}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
          />

          {/* Pricing Type */}
          <select
            name="pricing_type"
            value={formData.pricing_type}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
          >
            <option value="per_hour">Per Hour</option>
            <option value="per_day">Per Day</option>
            <option value="per_month">Per Month</option>
          </select>

          {/* Location */}
          <div>
            <label htmlFor="edit-workspace-location" className="block font-semibold mb-2">
              Location
            </label>
            <select
              id="edit-workspace-location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg"
            >
              {LOCATIONS.map((location) => (
                <option key={location.id} value={location.id}>
                  {location.name} &ndash; {location.shortAddress}
                </option>
              ))}
            </select>
          </div>

          {/* Active */}
          <label className="flex items-center gap-2 font-semibold">
            <input
              type="checkbox"
              name="is_active"
              checked={formData.is_active}
              onChange={handleChange}
              className="h-4 w-4"
            />
            Active (visible on the website)
          </label>

          {/* CTA */}
          <input
            name="cta_text"
            value={formData.cta_text}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
          />

          <input
            name="cta_url"
            value={formData.cta_url}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
          />

          {/* Submit */}
          <button
            disabled={saving}
            className="w-full py-3 bg-gradient-to-r from-black/80 to-[#f66a13] text-white rounded-lg"
          >
            {saving ? "Updating..." : "Update Workspace"}
          </button>

          {message && (
            <p className="text-center text-green-600 mt-3">{message}</p>
          )}
        </form>
      </motion.div>
    </section>
  );
}
