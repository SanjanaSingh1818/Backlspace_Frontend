import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Mehwish",
      role: "Product Manager",
      content:
        "Compliment interested discretion estimating on stimulated apartments oh.",
    },
    {
      name: "Elizabeth Jeff",
      role: "UI Designer",
      content:
        "Dear so sing when in find read of call. As distrusts behaviour abilities defective is.",
    },
    {
      name: "Emily Thomas",
      role: "Marketing Lead",
      content:
        "Never at water me might. On formed merits hunted unable merely by mr whence or.",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-24 bg-[#0f0f0f] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our <br /> Members Say
          </h2>

          <p className="text-gray-400 max-w-md mb-6">
            Hear directly from professionals who use Backspace every day for
            focused work, collaboration, and growth.
          </p>

         <a
  href="https://www.google.com/search?q=BackSpace+Coworking+Space+Reviews"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block bg-[#f77728] text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
>
  View More
</a>

        </motion.div>

        {/* RIGHT STACKED CARDS */}
        <div className="relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-[#f77728] text-2xl">
            ✨
          </div>

          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-[#111] rounded-xl p-6 shadow-lg max-w-md border border-gray-800"
          >
            <div className="flex items-start gap-3">
              <Quote className="text-[#f77728] w-5 h-5" />
              <p className="text-sm text-gray-300">
                {testimonials[0].content}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#f77728] text-black flex items-center justify-center font-bold">
                M
              </div>
              <div>
                <h4 className="font-semibold text-sm text-white">
                  {testimonials[0].name}
                </h4>
                <p className="text-xs text-gray-400">
                  {testimonials[0].role}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-[#1a1a1a] rounded-xl p-6 shadow-xl max-w-md ml-12 -mt-6 relative z-10 border border-[#f77728]"
          >
            <div className="flex items-start gap-3">
              <Quote className="text-[#f77728] w-5 h-5" />
              <p className="text-sm text-gray-300">
                {testimonials[1].content}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#f77728] text-black flex items-center justify-center font-bold">
                E
              </div>
              <div>
                <h4 className="font-semibold text-sm text-white">
                  {testimonials[1].name}
                </h4>
                <p className="text-xs text-gray-400">
                  {testimonials[1].role}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-[#111] rounded-xl p-6 shadow-lg max-w-md ml-6 -mt-6 border border-gray-800"
          >
            <div className="flex items-start gap-3">
              <Quote className="text-[#f77728] w-5 h-5" />
              <p className="text-sm text-gray-300">
                {testimonials[2].content}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#f77728] text-black flex items-center justify-center font-bold">
                E
              </div>
              <div>
                <h4 className="font-semibold text-sm text-white">
                  {testimonials[2].name}
                </h4>
                <p className="text-xs text-gray-400">
                  {testimonials[2].role}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
