import { Mail, Phone, MapPin, Instagram, MessageSquare, Linkedin } from 'lucide-react';
import logo from "../assets/white-logo-bg.png";


export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            {/* Logo Image */}
            <img src={logo} alt="Backspace Logo" className="h-12 w-auto mb-4 object-contain" />


            <p className="text-gray-400 mb-4">
              Your Space to Think, <br /> Collaborate, and Grow.
            </p>

            <div className="flex gap-3">


              <a
                href="https://www.instagram.com/backspacecoworking?igsh=dTgwMTl1Z2NrdDFo"
                className="w-10 h-10 bg-white/10 hover:bg-[#F66A13] rounded-full flex items-center justify-center transition-all duration-300"
              >

                <Instagram className="w-5 h-5" />
              </a>

              <a
                href="https://wa.me/+919999385375?text=Hello%20Backspace%20Coworking!%20I'm%20interested%20in%20your%20workspace%20solutions.%20Can%20you%20provide%20more%20details%3F"
                className="w-10 h-10 bg-white/10 hover:bg-[#F66A13] rounded-full flex items-center justify-center transition-all duration-300"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/backspacecoworking/"
                className="w-10 h-10 bg-white/10 hover:bg-[#F66A13] rounded-full flex items-center justify-center transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>


          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/about"
                  className="text-gray-400 hover:text-[#F66A13] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/workspaces"
                  className="text-gray-400 hover:text-[#F66A13] transition-colors"
                >
                  Workspace Solutions
                </a>
              </li>
              <li>
                <a
                  href="/amenities"
                  className="text-gray-400 hover:text-[#F66A13] transition-colors"
                >
                  Amenities
                </a>
              </li>
              <li>
                <a
                  href="/gallery"
                  className="text-gray-400 hover:text-[#F66A13] transition-colors"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="/testimonials"
                  className="text-gray-400 hover:text-[#F66A13] transition-colors"
                >
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/workspaces" className="hover:text-[#F66A13] transition-colors">Managed Office</a></li>
              <li><a href="/workspaces" className="hover:text-[#F66A13] transition-colors">Hot Desk</a></li>
              <li><a href="/workspaces" className="hover:text-[#F66A13] transition-colors">Dedicated Desk</a></li>
              <li><a href="/workspaces" className="hover:text-[#F66A13] transition-colors">Private Cabin</a></li>
              <li><a href="/workspaces" className="hover:text-[#F66A13] transition-colors">Meeting Rooms</a></li>
              <li><a href="/workspaces" className="hover:text-[#F66A13] transition-colors">Conference Rooms</a></li>
            </ul>
          </div>

      <div>
  <h4 className="text-lg font-bold mb-4">Contact Info</h4>

  <ul className="space-y-4">
    {/* Noida Address */}
    <li className="flex items-start gap-2 text-gray-400">
      <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />

      <a
        href="https://maps.app.goo.gl/gT3SaCGFJXQy59KL6"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-[#F66A13] transition-colors"
      >
        <span className="block font-semibold text-white">Noida</span>

        <span className="block mt-1">
         
          B.K. Tower, H-65,
          <br />
          Sector-63, Noida,
          <br />
          Uttar Pradesh 201301
        </span>
      </a>
    </li>

    {/* Delhi Address */}
    <li className="flex items-start gap-2 text-gray-400">
      <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />

      <a
        href="https://www.google.com/maps/search/?api=1&query=906%20%26%20907%2C%20Akashdeep%20Building%2C%2026A%2C%20Barakhamba%20Road%2C%20Connaught%20Place%2C%20New%20Delhi%20-%20110001"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-[#F66A13] transition-colors"
      >
        <span className="block font-semibold text-white">Delhi</span>

        <span className="block mt-1">
          
          906 & 907, Akashdeep Building, 26A, Barakhamba Road, Connaught Place, <br />New Delhi - 110001.
        </span>
      </a>
    </li>

    {/* Phone */}
    <li className="flex items-center gap-2 text-gray-400">
      <Phone className="w-5 h-5 flex-shrink-0" />

      <a
        href="tel:+919999385375"
        className="hover:text-[#F66A13] transition-colors"
      >
        +91 99993 85375
      </a>
    </li>

    {/* Email */}
    <li className="flex items-center gap-2 text-gray-400">
      <Mail className="w-5 h-5 flex-shrink-0" />

      <a
        href="mailto:info@backspacecoworking.com"
        className="hover:text-[#F66A13] transition-colors"
      >
        info@backspacecoworking.com
      </a>
    </li>
  </ul>
</div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">

          {/* Left */}
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Backspace Coworking and Managed Offices. All rights reserved.
          </p>

          {/* Middle */}
          <p className="text-gray-400 text-sm">
            Powered by{" "}
            <a
              href="https://genesisvirtue.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F66A13] transition-colors font-medium"
            >
              Genesis Virtue
            </a>
          </p>

          {/* Right */}
          {/* <div className="flex gap-6 text-sm">
    <a href="#" className="text-gray-400 hover:text-[#F66A13] transition-colors">
      Privacy Policy
    </a>
    <a href="#" className="text-gray-400 hover:text-[#F66A13] transition-colors">
      Terms of Service
    </a>
  </div> */}

        </div>

      </div>
    </footer>
  );
}
