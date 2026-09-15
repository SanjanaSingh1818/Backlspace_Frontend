import Navbar from '../components/Navbar';
import Gallery from '../components/Gallery';
import { Helmet } from "react-helmet-async";



export default function GalleryPage() {
  return (
    <>
      <Helmet>
        <title>
          Coworking Space Gallery in Noida | Backspace Coworking
        </title>

        <meta
          name="description"
          content="Explore our coworking space gallery featuring private cabins, dedicated desks, hot desks, meeting rooms, conference rooms and premium amenities in Noida Sector 63."
        />

        <meta
          name="robots"
          content="index, follow, max-image-preview:large"
        />

        <link
          rel="canonical"
          href="https://www.backspacecoworking.com/gallery"
        />

        <meta
          property="og:title"
          content="Coworking Space Gallery in Noida | Backspace Coworking"
        />

        <meta
          property="og:description"
          content="Explore our coworking workspace gallery including private cabins, dedicated desks, meeting rooms, conference rooms and premium amenities."
        />

        <meta
          property="og:url"
          content="https://www.backspacecoworking.com/gallery"
        />

        <meta property="og:type" content="website" />

        <meta
          property="og:site_name"
          content="Backspace Coworking"
        />
      </Helmet>
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Gallery />
      </div>

    </div>
    </>
  );
}
