import { apiBaseUrl } from "../../../lib/apiBase";
import { getAdminToken } from "../../../lib/adminAuth";
import { LOCATIONS, DEFAULT_LOCATION_ID } from "../../../lib/locations";
import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Upload, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AddWorkspace() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    discount: "",
    pricing_type: "per_day",
    location: DEFAULT_LOCATION_ID as string,
    cta_text: "Book Now",
    cta_url: "#",
  });

  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // -------------------------
  // Handle input change
  // -------------------------
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // -------------------------
  // Handle image select
  // -------------------------
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  // -------------------------
  // Submit form
  // -------------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!image) {
      setMessage("❌ Please select an image");
      setLoading(false);
      return;
    }

    try {
      const data = new FormData();
      data.append("image", image);
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("price", formData.price);
      data.append("discount", formData.discount || "0");
      data.append("pricing_type", formData.pricing_type);
      data.append("location", formData.location);
      data.append("cta_text", formData.cta_text);
      data.append("cta_url", formData.cta_url);

      // ✅ VERY IMPORTANT FIX
      const token = getAdminToken();

      const response = await axios.post(
        `${apiBaseUrl}/api/workspaces`,
        data,
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
          withCredentials: true,
        }
      );

      if (response.status === 201) {
        setMessage("✅ Workspace added successfully!");
        setTimeout(() => navigate("/admin/dashboard"), 1500);
      }
    } catch (error: any) {
      console.error("❌ Error adding workspace:", error);
      setMessage(
        error?.response?.data?.message ||
          "❌ Failed to add workspace. Please check server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8"
      >
        {/* Close Button */}
        <button
          onClick={() => navigate("/admin/dashboard")}
          className="absolute top-5 right-5 text-gray-500 hover:text-[#f66a13]"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Add <span className="text-[#f66a13]">Workspace</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block font-semibold mb-2">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={3}
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>

          {/* Image */}
          <div>
            <label className="block font-semibold mb-2">Upload Image</label>
            <div className="flex items-center gap-3">
              <Upload className="w-5 h-5 text-gray-500" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                required
                className="w-full"
              />
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="block font-semibold mb-2">Price (₹)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>

          {/* Discount */}
          <div>
            <label className="block font-semibold mb-2">Discount (%)</label>
            <input
              type="number"
              name="discount"
              value={formData.discount}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>

          {/* Location */}
          <div>
            <label htmlFor="workspace-location" className="block font-semibold mb-2">
              Location
            </label>
            <select
              id="workspace-location"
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

          {/* Pricing Type */}
          <div>
            <label className="block font-semibold mb-2">Pricing Type</label>
            <select
              name="pricing_type"
              value={formData.pricing_type}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg"
            >
              <option value="per_hour">Per Hour</option>
              <option value="per_day">Per Day</option>
              <option value="per_month">Per Month</option>
            </select>
          </div>

          {/* CTA Text */}
          <input
            name="cta_text"
            value={formData.cta_text}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
          />

          {/* CTA URL */}
          <input
            name="cta_url"
            value={formData.cta_url}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
          />

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-black/80 to-[#f77423] text-white rounded-lg"
          >
            {loading ? "Adding..." : "Add Workspace"}
          </button>

          {message && (
            <p
              className={`text-center font-medium ${
                message.startsWith("✅") ? "text-green-600" : "text-red-500"
              }`}
            >
              {message}
            </p>
          )}
        </form>
      </motion.div>
    </section>
  );
}
