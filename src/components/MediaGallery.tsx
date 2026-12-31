import { motion } from "framer-motion";
import MediaGallery1 from "../assets/media-gallery/WhatsApp Image 2026-08-03 at 17.24.34.jpeg";
import MediaGallery2 from "../assets/media-gallery/WhatsApp Image 2026-08-03 at 17.27.04.jpeg";
import MediaGallery3 from "../assets/media-gallery/WhatsApp Image 2026-08-03 at 17.28.05.jpeg";
import MediaGallery4 from "../assets/media-gallery/WhatsApp Image 2026-08-03 at 17.28.08.jpeg";

const mediaImages = [MediaGallery1, MediaGallery2, MediaGallery3, MediaGallery4];

export default function MediaGallery() {
  return (
    <section className="bg-white py-24" aria-labelledby="media-gallery-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 id="media-gallery-heading" className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Our <span className="text-[#F66A13]">Media Gallery</span>
          </h2>
          <div className="mx-auto mb-6 h-1 w-24 bg-gradient-to-r from-black/80 to-[#F66A13]" />
          <p className="mx-auto max-w-3xl text-xl text-gray-600">
            A closer look at life and work at Backspace Coworking.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {mediaImages.map((image, index) => (
            <motion.div
              key={image}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-2xl shadow-lg"
            >
              <img
                src={image}
                alt={`Backspace Coworking media gallery image ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
