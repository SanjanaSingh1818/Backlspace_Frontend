// src/App.tsx
import { Routes, Route, useLocation } from "react-router-dom";
import SeoHead from "./components/SeoHead";
import siteSeo from "./data/siteSeo.json";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import WorkspaceSolutionsPage from "./pages/WorkspacePage";
import AmenitiesPage from "./pages/AmenitiesPage";
import GalleryPage from "./pages/GalleryPage";
import TestimonialsPage from "./pages/TestimonialsPage";
import ContactPage from "./pages/ContactPage";
import Admin from "./pages/Admin";
import AdminSignup from "./components/admin/AdminSignup";
import AddWorkspace from "./components/admin/workspace/addWorkspace";
import EditWorkspace from "./components/admin/workspace/editWorkspace";

export default function App() {
  const path = useLocation().pathname.replace(/\/+$/, "") || "/";
  const page = Object.prototype.hasOwnProperty.call(siteSeo, path)
    ? siteSeo[path as keyof typeof siteSeo]
    : undefined;

  return (
    <div className="min-h-screen flex flex-col">
      {page && <SeoHead path={path} page={page} />}
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/workspaces" element={<WorkspaceSolutionsPage />} />
          <Route path="/amenities" element={<AmenitiesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin-signup" element={<AdminSignup />} />
          <Route path="/add-workspace" element={<AddWorkspace />} />
          <Route path="/edit-workspace/:id" element={<EditWorkspace />} />
          <Route path="/admin/dashboard" element={<Admin />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
