import Navbar from '../components/Navbar';
import Amenities from '../components/Amenities';
import { Helmet } from "react-helmet-async";



export default function AmenitiesPage() {
  return (
   <>
   <Helmet>
        <title>
          Coworking Amenities in Noida Sector 63 | Backspace Coworking
        </title>

        <meta
          name="description"
          content="Explore premium coworking amenities at Backspace Coworking in Noida Sector 63, including high-speed internet, meeting rooms, conference rooms, lounge areas, calling booths, 24/7 access and more."
        />

        <meta
          name="robots"
          content="index, follow, max-image-preview:large"
        />

        <link
          rel="canonical"
          href="https://www.backspacecoworking.com/amenities"
        />

        <meta
          property="og:title"
          content="Coworking Amenities in Noida Sector 63 | Backspace Coworking"
        />

        <meta
          property="og:description"
          content="Discover the premium amenities available at Backspace Coworking, including high-speed Wi-Fi, meeting rooms, conference rooms, lounge areas and more."
        />

        <meta
          property="og:url"
          content="https://www.backspacecoworking.com/amenities"
        />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Backspace Coworking" />
      </Helmet>
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Amenities />
      </div>
   
    </div>
   </>
  );
}
