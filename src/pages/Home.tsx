// src/pages/Home.tsx
import { motion } from "framer-motion";
import Hero from "../components/Hero";
import About from "../components/About";
import WorkspaceSolutions from "../components/WorkspaceSolutions";
import Amenities from "../components/Amenities";
import Gallery from "../components/Gallery";
import MediaGallery from "../components/MediaGallery";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <>
     <Helmet>
        <title>
          Backspace Coworking & Managed Offices in Noida | Flexible Office Space
        </title>

        <meta
          name="description"
          content="Backspace Coworking offers managed offices, private cabins, dedicated desks, hot desks, meeting rooms and day passes in Noida Sector 63."
        />

        <link
          rel="canonical"
          href="https://www.backspacecoworking.com/"
        />
      </Helmet>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-white"
    >
      <Hero />
      <About />
      <WorkspaceSolutions />
      <Amenities />
      <Gallery />
      <MediaGallery />
      <Testimonials />
      <Contact />
    </motion.div>
    </>
  );
}
