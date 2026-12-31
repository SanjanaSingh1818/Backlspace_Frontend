import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { Target, Users, Lightbulb, Award } from "lucide-react";
import Img from "../assets/about.jpeg";

const features = [
  {
    icon: Target,
    title: "Our Missions",
    description:
      "To provide exceptional workspaces that inspire productivity and foster collaboration among professionals.",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "Building a vibrant community of entrepreneurs, freelancers, and businesses that grow together.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Hub",
    description:
      "Creating an environment that sparks creativity and drives innovation through modern amenities.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description:
      "Delivering world-class infrastructure and services that exceed expectations every day.",
  },
];

export default function About({ headingAs: Heading = "h2" }: { headingAs?: "h1" | "h2" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [1.05, 1]), {
    stiffness: 60,
    damping: 15,
  });

  // ✨ Variants for wave animation
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
        type: "spring",
        stiffness: 120,
      },
    },
  };

  return (
   <section
  id="about"
  ref={ref}
  className="relative py-20 sm:py-24 md:py-28 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden"
>
  {/* Background glow */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-10 left-10 w-60 h-60 bg-[#F66A13] rounded-full blur-3xl"></div>
    <div className="absolute bottom-10 right-10 w-72 h-72 bg-black rounded-full blur-3xl"></div>
  </div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-14 sm:mb-20"
    >
      <Heading className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">
        About <span className="text-[#F66A13]">Backspace</span>
      </Heading>
      <div className="w-20 h-1 bg-gradient-to-r from-black/80 to-[#F66A13] mx-auto mb-4" />
      <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
        More than just a workspace — we're a community of innovators and creators.
      </p>
    </motion.div>

    {/* Image + Text */}
    <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center mb-20">
      
      <motion.div
        style={{ y, scale }}
        className="relative w-full h-[220px] sm:h-[280px] md:h-[380px] lg:h-[480px] overflow-hidden rounded-2xl shadow-xl"
      >
        <motion.img
          src={Img}
          alt="Backspace Coworking"
          className="w-full h-full object-cover rounded-2xl"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="space-y-4 sm:space-y-6"
      >
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Heartfelt Workspace Experience
        </h3>

        <p className="text-sm sm:text-base text-gray-600">
          Built to redefine the way people work, Backspace delivers premium coworking
          spaces where productivity feels effortless.
        </p>

        <p className="text-sm sm:text-base text-gray-600">
          Whether you’re a solo creator or a growing team, we support every stage.
        </p>

        <div className="flex justify-center md:justify-start gap-6 pt-2">
          {[
            { value: "500+", label: "Members" },
            { value: "50+", label: "Companies" },
            { value: "24/7", label: "Access" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#F66A13]">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>

    {/* Feature cards */}
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-2 gap-3 sm:gap-8 lg:grid-cols-4"
    >
      {features.map((feature) => (
        <motion.div
          key={feature.title}
          variants={cardVariants}
          whileHover={{ y: -6, scale: 1.04 }}
          className="bg-white rounded-xl p-3 sm:p-6 text-center shadow-md hover:shadow-xl transition"
        >
          <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-black to-[#F66A13] rounded-full">
            <feature.icon className="w-7 h-7 text-white" />
          </div>

          <h4 className="font-bold text-sm sm:text-lg mb-1">
            {feature.title}
          </h4>
          <p className="text-sm text-gray-600">
            {feature.description}
          </p>
        </motion.div>
      ))}
    </motion.div>
  </div>
</section>

  );
}
