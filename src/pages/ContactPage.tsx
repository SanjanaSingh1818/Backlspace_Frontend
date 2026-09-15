import Navbar from '../components/Navbar';
import Contact from '../components/Contact';
import { Helmet } from "react-helmet-async";



export default function ContactPage() {
  return (
   <>
     <Helmet>
        <title>
          Contact Backspace Coworking | Coworking Space in Noida Sector 63
        </title>

        <meta
          name="description"
          content="Contact Backspace Coworking in Noida Sector 63 to book a workspace, private cabin, meeting room, managed office or schedule a site visit."
        />

        <meta
          name="robots"
          content="index, follow, max-image-preview:large"
        />

        <link
          rel="canonical"
          href="https://www.backspacecoworking.com/contact"
        />

        <meta
          property="og:title"
          content="Contact Backspace Coworking"
        />

        <meta
          property="og:description"
          content="Get in touch with Backspace Coworking in Noida Sector 63 for workspace bookings, office solutions and business enquiries."
        />

        <meta
          property="og:url"
          content="https://www.backspacecoworking.com/contact"
        />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Backspace Coworking" />
      </Helmet>

    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Contact />
      </div>

    </div>
   </>
  );
}
