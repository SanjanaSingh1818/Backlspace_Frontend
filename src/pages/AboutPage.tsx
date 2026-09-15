import Navbar from '../components/Navbar';
import About from '../components/About';
import { Helmet } from "react-helmet-async";



export default function AboutPage() {
  return (
   <>
    <Helmet>
        <title>
          About Backspace Coworking in Noida | Our Mission and Community
        </title>

        <meta
          name="description"
          content="Learn about Backspace Coworking in Noida Sector 63, our mission, coworking community, premium workspace facilities and professional work environment."
        />

        <meta
          name="robots"
          content="index, follow, max-image-preview:large"
        />

        <link
          rel="canonical"
          href="https://www.backspacecoworking.com/about"
        />

        <meta
          property="og:title"
          content="About Backspace Coworking in Noida"
        />

        <meta
          property="og:description"
          content="Discover the mission, community and premium workspace experience at Backspace Coworking in Noida Sector 63."
        />

        <meta
          property="og:url"
          content="https://www.backspacecoworking.com/about"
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
        <About />
      </div>
    
    </div>
   </>
  );
}
