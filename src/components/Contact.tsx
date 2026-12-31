import { apiBaseUrl } from "../lib/apiBase";
import { LOCATIONS, DEFAULT_LOCATION_ID, getLocation, type LocationId } from "../lib/locations";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import axios from 'axios';

export default function Contact({ headingAs: Heading = "h2" }: { headingAs?: "h1" | "h2" }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: DEFAULT_LOCATION_ID as LocationId,
    service_interest: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const res = await axios.post(`${apiBaseUrl}/api/contact`, formData);
      if (res.status === 201 || res.status === 200) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          location: DEFAULT_LOCATION_ID as LocationId,
          service_interest: '',
          message: '',
        });
        setTimeout(() => setSuccess(false), 5000);
      } else {
        setError('Failed to submit form. Please try again.');
      }
    } catch (err) {
      console.error('Error submitting contact form:', err);
      setError('Failed to submit form. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Heading className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get in <span className="text-[#F66A13]">Touch</span>
          </Heading>
          <div className="w-24 h-1 bg-gradient-to-r from-black/80 to-[#F66A13] mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>

            <div className="space-y-6">
              {/* Address */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900">Visit Us</h4>

              {LOCATIONS.map((location) => (
                <div key={location.id} className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 bg-gradient-to-br from-black/80 to-[#F66A13] rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>

                  <a
                    href={location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-[#F66A13] transition-colors"
                  >
                    <p className="font-semibold text-gray-900">{location.name}</p>
                    <p>
                      {location.address}
                      <br />
                      {location.hours}
                    </p>
                  </a>
                </div>
              ))}
            </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-black/80 to-[#F66A13] rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Call Us</h4>
                  <p className="text-gray-600">
                    <a
                      href="tel:+919999385375"
                      className="hover:text-[#F66A13] transition-colors"
                    >
                      +91 99993 85375
                    </a>
                    <br />
                    Mon–Sat: 9:00 AM – 7:00 PM
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-black/80 to-[#F66A13] rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Email Us</h4>
                  <a
                    href="mailto:info@backspacecoworking.com"
                    className="text-gray-600 hover:text-[#F66A13] transition-colors"
                  >
                    info@backspacecoworking.com
                  </a>
                </div>
              </div>
            </div>

            {/* Map follows whichever branch is selected in the form. */}
            <div className="mt-8 rounded-xl overflow-hidden shadow-lg h-64">
              <iframe
                key={formData.location}
                title={`Map of Backspace ${getLocation(formData.location).name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  getLocation(formData.location).address
                )}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F66A13] focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F66A13] focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F66A13] focus:border-transparent"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-location"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Preferred Location *
                </label>
                <select
                  id="contact-location"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F66A13] focus:border-transparent"
                >
                  {LOCATIONS.map((location) => (
                    <option key={location.id} value={location.id}>
                      {location.name} &ndash; {location.shortAddress}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-gray-500">
                  {getLocation(formData.location).address}
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Interested In</label>
                <select
                  name="service_interest"
                  value={formData.service_interest}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F66A13] focus:border-transparent"
                >
                  <option value="">Select a service</option>
                  <option value="managed_office">Managed Office</option>
                  <option value="hot_desk">Hot Desk</option>
                  <option value="dedicated_desk">Dedicated Desk</option>
                  <option value="private_cabin">Private Cabin</option>
                  <option value="meeting_room">Meeting Room</option>
                  <option value="conference_room">Conference Room</option>
                  <option value="flexi_office">Flexi Office</option>
                  <option value="day_pass">Day Pass</option>

                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F66A13] focus:border-transparent resize-none"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>

              {success && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                  Thank you for contacting us! We'll get back to you soon.
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 text-[#F66A13] px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-black/80 to-[#F66A13] hover:from-black/90 hover:to-[#F66A13] text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-all duration-300 disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send Message'}
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
