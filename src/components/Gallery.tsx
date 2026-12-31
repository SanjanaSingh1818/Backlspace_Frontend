import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Img1 from "../assets/elegant corridor.jpeg";
import Img2 from "../assets/dedicated desk.jpeg";
import Img3 from "../assets/backspace bay.jpeg";
import Img4 from "../assets/lounge.jpeg";
import Img5 from "../assets/hot desk.jpg";
import Img6 from "../assets/9 seater team cabin room.jpeg";
import Img7 from "../assets/breakout zone .jpeg";
import Img8 from "../assets/calling booth.jpeg";
import Img9 from "../assets/Director cabin.jpeg";
import Img10 from "../assets/4 seater team cabin .jpeg";
import Img11 from "../assets/conference.jpeg";
import Img12 from "../assets/meeting.jpg";
import NewOffice1 from "../assets/new-office-image/b1.jpeg";
import NewOffice2 from "../assets/new-office-image/b2.jpeg";
import NewOffice3 from "../assets/new-office-image/b3.jpeg";
import NewOffice4 from "../assets/new-office-image/b4.jpeg";
import NewOffice5 from "../assets/new-office-image/b5.jpeg";
import NewOffice6 from "../assets/new-office-image/b6.jpeg";
import NewOffice7 from "../assets/new-office-image/b7.jpeg";
import NewOffice8 from "../assets/new-office-image/b8.jpeg";
import NewOffice9 from "../assets/new-office-image/b9.jpeg";
import NewOffice10 from "../assets/new-office-image/b10.jpeg";
import NewOffice11 from "../assets/new-office-image/b11.jpeg";
import NewOffice12 from "../assets/new-office-image/b12.jpeg";
import NewOffice13 from "../assets/new-office-image/b13.jpeg";

type Office = "noida" | "new-delhi";

const offices: { id: Office; label: string }[] = [
  { id: "noida", label: "Noida" },
  { id: "new-delhi", label: "New Delhi" },
];

const noidaImages = [
  [Img1, "Elegant Corridor", "amenities"],
  [Img2, "Dedicated Desks", "workspace"],
  [Img3, "Backspace Bay", "workspace"],
  [Img4, "Lounge Area", "amenities"],
  [Img5, "Hot Desks", "workspace"],
  [Img6, "9 Seater Team Cabin", "workspace"],
  [Img7, "Breakout Zone", "amenities"],
  [Img8, "Calling Booth", "amenities"],
  [Img9, "Director Cabin", "workspace"],
  [Img10, "4 Seater Team Cabin", "workspace"],
  [Img11, "Conference Room", "workspace"],
  [Img12, "Meeting Room", "workspace"],
] as const;

const newDelhiImages = [
  NewOffice1, NewOffice2, NewOffice3, NewOffice4, NewOffice5, NewOffice6,
  NewOffice7, NewOffice8, NewOffice9, NewOffice10, NewOffice11, NewOffice12,
  NewOffice13,
];

const galleryImages = [
  ...noidaImages.map(([url, caption, category]) => ({
    url,
    caption,
    category,
    office: "noida" as const,
  })),
  ...newDelhiImages.map((url, index) => ({
    url,
    caption: `Backspace New Delhi Office ${index + 1}`,
    category: "workspace",
    office: "new-delhi" as const,
  })),
];

export default function Gallery({ headingAs: Heading = "h2" }: { headingAs?: "h1" | "h2" }) {
  const [activeOffice, setActiveOffice] = useState<Office>("noida");
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[number] | null>(null);
  const filteredImages = galleryImages.filter((image) => image.office === activeOffice);

  return (
    <section id="gallery" className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <Heading className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            See Our <span className="text-[#F66A13]">Work Places</span>
          </Heading>
          <div className="w-24 h-1 bg-gradient-to-r from-black/80 to-[#F66A13] mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take a virtual tour of our workspaces and amenities.
          </p>
        </motion.div>

        <div
          className="relative z-10 mx-auto mb-14 flex w-fit max-w-full flex-wrap justify-center gap-3 rounded-2xl bg-white p-3 shadow-md"
          role="tablist"
          aria-label="Office location"
        >
          {offices.map((office) => (
            <button
              key={office.id}
              type="button"
              role="tab"
              aria-selected={activeOffice === office.id}
              onClick={() => {
                setActiveOffice(office.id);
                setSelectedImage(null);
              }}
              className={`rounded-xl px-6 py-3 text-base font-semibold leading-none transition-all ${
                activeOffice === office.id
                  ? "bg-[#F66A13] text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-[#F66A13]"
              }`}
            >
              {office.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                layout
                key={image.url}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
                whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg aspect-square"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.url}
                  alt={`${image.caption} at ${image.office === "noida" ? "B.K. Tower, Noida" : "Connaught Place, New Delhi"}`}
                  loading={index < 4 ? "eager" : "lazy"}
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-sm font-medium">
                      {image.office === "noida" ? "B.K. Tower, Noida" : "Connaught Place, New Delhi"}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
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
              aria-label="Close image preview"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="max-w-5xl w-full"
              onClick={(event) => event.stopPropagation()}
            >
              <img src={selectedImage.url} alt={selectedImage.caption} className="w-full h-auto rounded-lg shadow-2xl" />
              <div className="text-center mt-4">
                <p className="text-white text-xl font-semibold">{selectedImage.caption}</p>
                <p className="text-[#F66A13]">
                  {selectedImage.office === "noida" ? "B.K. Tower, Sector 63, Noida" : "906 & 907, Akashdeep Building, 26A, Barakhamba Road, Connaught Place, New Delhi - 110001."}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
