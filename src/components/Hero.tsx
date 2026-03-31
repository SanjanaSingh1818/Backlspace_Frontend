import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import img1 from "../assets/img2.jpg";
import img2 from "../assets/img22.webp";
import img3 from "../assets/img8.jpg";
import img4 from "../assets/img7.jpg";
import backspaceIcon from "../assets/images.png";
import img from "../assets/heropage.jpeg";
import sound from "../assets/analog-appliance-button-15-186961.mp3";

export default function Hero() {
  const images = [img1, img2, img3, img4];
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef(null);
  const audioRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    audioRef.current = new Audio(sound);
    timeoutRef.current = setTimeout(
      () => setCurrentIndex((prev) => (prev + 1) % images.length),
      4000
    );
    return () => clearTimeout(timeoutRef.current);
  }, [currentIndex]);

  const handleKeyPress = () => {
    audioRef.current?.play();
    navigate("/contact");
  };

  return (
    <section className="relative min-h-[80vh] md:min-h-[90vh] py-24 md:py-32 overflow-hidden">
      
      <img
        src={img}
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row-reverse items-center gap-12 md:gap-20">
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="w-full md:w-1/2 text-center md:text-left text-white"
        >
          <p className="text-white/90 text-base sm:text-lg mb-4 tracking-wide">
            Connect, Collaborate and Create.
          </p>

          <h1 className="
            text-3xl
            sm:text-4xl
            md:text-6xl
            lg:text-7xl
            font-extrabold
            leading-tight
          ">
            Work better
            <br />
            Think bigger
          </h1>

          <div className="
            mt-6
            flex flex-wrap
            items-center
            justify-center md:justify-start
            gap-3
            text-2xl sm:text-3xl md:text-5xl
            font-extrabold
          ">
            <span className="text-[#F66A13]">Choose</span>

            <motion.button
              onClick={handleKeyPress}
              whileHover={{ scale: 1.05 }}
              animate={{
                boxShadow: [
                  "0 0 0px rgba(247,116,35,0)",
                  "0 0 14px rgba(247,116,35,0.8)",
                  "0 0 0px rgba(247,116,35,0)",
                ],
              }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="
                bg-white text-black
                px-5 py-3
                sm:px-6 sm:py-4
                flex items-center gap-3
                rounded-md
                shadow-lg
                border border-black
              "
            >
              <span className="text-sm sm:text-base">backspace</span>
              <img
                src={backspaceIcon}
                alt="Backspace"
                className="w-5 h-5 sm:w-6 sm:h-6"
              />
            </motion.button>
          </div>

          <p className="
            text-white/90
            text-sm sm:text-base md:text-lg
            mt-6 md:mt-8
            max-w-xl
            mx-auto md:mx-0
            leading-relaxed
          ">
            Discover how <span className="font-semibold text-white">Backspace</span> helps
            you complete your most impactful and inspired work
            in our thoughtfully designed coworking spaces.
          </p>
        </motion.div>

        <div className="w-full md:w-1/2 hidden md:block" />
      </div>


    </section>
  );
}
