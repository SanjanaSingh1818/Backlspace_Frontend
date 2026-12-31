import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface Workspace {
  _id: string;
  title: string;
  description: string;
  image_url: string;
  price: number;
  discount?: number;
  pricing_type: "per_hour" | "per_day" | "per_month"; // ✅ added
  cta_text: string;
  cta_url: string;
}

interface WorkspaceCardProps {
  workspace: Workspace;
  onCtaClick?: () => void;
}

export default function WorkspaceCard({
  workspace,
  onCtaClick,
}: WorkspaceCardProps) {
  const discount = workspace.discount ?? 0;
  const hasDiscount = discount > 0;
  const discountedPrice = hasDiscount
    ? workspace.price - (workspace.price * discount) / 100
    : workspace.price;

  // ✅ Pricing label mapping
  const pricingLabelMap: Record<Workspace["pricing_type"], string> = {
    per_hour: "/hour",
    per_day: "/day",
    per_month: "/month",
  };

  const pricingLabel = pricingLabelMap[workspace.pricing_type] || "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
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
          src={workspace.image_url}
          alt={workspace.title}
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
                  ₹{workspace.price.toLocaleString()}
                </span>
              )}
              <span className="text-lg sm:text-2xl font-bold text-gray-900">
                ₹{discountedPrice.toLocaleString()}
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
