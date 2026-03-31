import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Img1 from '../assets/elegant corridor.jpeg';
import Img2 from '../assets/dedicated desk.jpeg';
import Img3 from '../assets/backspace bay.jpeg';
import Img4 from '../assets/lounge.jpeg';
import Img5 from '../assets/hot desk.jpg';
import Img6 from '../assets/9 seater team cabin room.jpeg';
import Img7 from '../assets/breakout zone .jpeg';
import Img8 from '../assets/calling booth.jpeg';
import Img9 from '../assets/Director cabin.jpeg';
import Img10 from '../assets/4 seater team cabin .jpeg';
import Img11 from '../assets/conference.jpeg';
import Img12 from '../assets/meeting.jpg';

const galleryImages = [
  {
    url: Img1,
    caption: 'Elegant Corridor',
    category: 'amenities',
  },
  {
    url: Img2,
    caption: 'Dedicated Desks',
    category: 'workspace',
  },
  {
    url: Img3,
    caption: 'Backspace Bay',
    category: 'workspace',
  },
  {
    url: Img4,
    caption: 'Lounge Area',
    category: 'amenities',
  },
  {
    url: Img5,
    caption: 'Hot Desks',
    category: 'workspace',
  },
  {
    url: Img6,
    caption: '9 Seater Team Cabin',
    category: 'workspace',
  },
  {
    url: Img7,
    caption: 'Breakout Zone',
    category: 'amenities',
  },
  {
    url: Img8,
    caption: 'Calling Booth',
    category: 'amenities',
  },
  {
    url: Img9,
    caption: 'Director Cabin',
    category: 'workspace',
  },
  {
    url: Img10,
    caption: '4 Seater Team Cabin',
    category: 'workspace',
  },

  {
    url: Img11,
    caption: 'Conference Room',
    category: 'workspace',
  },
  {
    url: Img12,
    caption: 'Meeting Room',
    category: 'workspace',
  },

];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  return (
    <section id="gallery" className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
           See Our <span className="text-[#F66A13]"> Work Places</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-black/80 to-[#F66A13] mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take a virtual tour of our stunning workspace and amenities
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg aspect-square"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.url}
                alt={image.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-semibold text-lg">{image.caption}</p>
                  <p className="text-[#F66A13] text-sm">{image.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-[#F66A13] transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.url}
                alt={selectedImage.caption}
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="text-center mt-4">
                <p className="text-white text-xl font-semibold">{selectedImage.caption}</p>
                <p className="text-[#F66A13]">{selectedImage.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
