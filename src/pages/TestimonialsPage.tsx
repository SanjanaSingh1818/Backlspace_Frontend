import Navbar from '../components/Navbar';
import Testimonials from '../components/Testimonials';
import { Helmet } from "react-helmet-async";



export default function TestimonialsPage() {
  return (
   <>
      <Helmet>
        <title>
          Client Testimonials | Backspace Coworking Noida Sector 63
        </title>

        <meta
          name="description"
          content="Read genuine reviews and testimonials from entrepreneurs, startups, freelancers and businesses who work at Backspace Coworking in Noida Sector 63."
        />

        <meta
          name="robots"
          content="index, follow, max-image-preview:large"
        />

        <link
          rel="canonical"
          href="https://www.backspacecoworking.com/testimonials"
        />

        <meta
          property="og:title"
          content="Client Testimonials | Backspace Coworking"
        />

        <meta
          property="og:description"
          content="See what our members say about their experience at Backspace Coworking in Noida Sector 63."
        />

        <meta
          property="og:url"
          content="https://www.backspacecoworking.com/testimonials"
        />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Backspace Coworking" />
      </Helmet>
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Testimonials />
      </div>

    </div>
   </>
  );
}
