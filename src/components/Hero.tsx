import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import backspaceIcon from "../assets/images.png";
import sound from "../assets/analog-appliance-button-15-186961.mp3";
import barakhambaVideo from "../assets/hero-video/barakhamba.mp4";
import backspaceVideo from "../assets/hero-video/backs space (2).mp4";
import barakhambaPoster from "../assets/hero-video/barakhamba-poster.jpg";
import backspacePoster from "../assets/hero-video/backspace-poster.jpg";

const SLIDES = [
  { video: barakhambaVideo, poster: barakhambaPoster },
  { video: backspaceVideo, poster: backspacePoster },
] as const;

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  // Both hero videos used to download on page load, competing with everything
  // else for bandwidth. Only the first one is fetched up front; the second is
  // allowed to load shortly after the page settles.
  const [loadableCount, setLoadableCount] = useState(1);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    audioRef.current = new Audio(sound);
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((previous) => (previous + 1) % SLIDES.length);
    }, 8000);

    return () => window.clearInterval(timer);
  }, []);

  // Let the rest of the page load first, then fetch the remaining videos.
  useEffect(() => {
    const start = () => setLoadableCount(SLIDES.length);
    const timer = window.setTimeout(start, 2500);

    if (document.readyState === "complete") {
      window.setTimeout(start, 1200);
    } else {
      window.addEventListener("load", start, { once: true });
    }

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);

  const handleKeyPress = () => {
    audioRef.current?.play();
    navigate("/contact");
  };

  return (
    <section className="relative min-h-[80vh] md:min-h-[90vh] py-24 md:py-32 overflow-hidden">
      
      {SLIDES.map((slide, index) => {
        const isActive = index === currentIndex;
        // Keep the poster visible until this clip is actually allowed to load,
        // so the hero paints immediately on a slow connection.
        const canLoad = index < loadableCount || isActive;

        return (
          <video
            key={slide.video}
            autoPlay
            muted
            loop
            playsInline
            poster={slide.poster}
            preload={index === 0 ? "auto" : "none"}
            aria-hidden={!isActive}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            {canLoad && <source src={slide.video} type="video/mp4" />}
          </video>
        );
      })}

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

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3" aria-label="Hero video carousel controls">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.video}
            type="button"
            onClick={() => setCurrentIndex(index)}
            aria-label={`Show hero video ${index + 1}`}
            aria-current={index === currentIndex}
            className={`h-2.5 rounded-full transition-all ${
              index === currentIndex ? "w-8 bg-[#F66A13]" : "w-2.5 bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </div>

    </section>
  );
}
