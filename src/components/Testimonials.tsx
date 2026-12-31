import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "singh yogit",
    date: "5 months ago",
    content:
      "I recently visited this co-working space and was highly impressed. Being near the metro is a huge time-saver. The environment is kept very silent; I needed a professional, no-distractions zone. Definitely one of the best co-working spaces—great vibes and very well maintained.",
    reviewUrl:
      "https://www.google.com/maps/contrib/102720747680717719852/reviews?hl=en-GB",
  },
  {
    name: "poonam bansal",
    date: "5 months ago",
    content:
      "B.K. Towers is a great office space whether you are looking for short term or long term. I was visiting from the US and rented this on a short-term basis—I loved it. The conference rooms are very functional, and the place is well maintained and managed. This spot is my next go-to whenever I travel to Delhi.",
    reviewUrl:
      "https://www.google.com/maps/contrib/112174040549950706214/reviews?hl=en-GB",
  },
  {
    name: "anchal agarwal",
    date: "5 months ago",
    content:
      "Great place to work! It provides the best amenities and is near the metro station, making it convenient for travellers. I took a one-day pass and had a wonderful experience.",
    reviewUrl:
      "https://www.google.com/maps/contrib/107408564594759505863/reviews?hl=en-GB",
  },
  {
    name: "DEEPA GUPTA",
    date: "a month ago",
    content:
      "It feels like a second home—lovely environment and hospitable staff. The nearby metro station makes it even more attractive, and the prices are reasonable compared with other places.",
    reviewUrl:
      "https://www.google.com/maps/contrib/111411788969593124669/reviews?hl=en-GB",
  },
];

export default function Testimonials({ headingAs: Heading = "h2" }: { headingAs?: "h1" | "h2" }) {
  return (
    <section
      id="testimonials"
      className="py-24 bg-[#0f0f0f] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Heading className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our <br /> Members Say
          </Heading>

          <p className="text-gray-400 max-w-md mb-6">
            Hear directly from professionals who use Backspace every day for
            focused work, collaboration, and growth.
          </p>

          <a
            href="https://www.google.com/search?q=BackSpace+Coworking+Space+Reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#f77728] text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
          >
            View More
          </a>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bg-[#111] rounded-xl p-3 sm:p-6 shadow-lg border ${
                index === 1 ? "border-[#f77728]" : "border-gray-800"
              }`}
            >
              <div className="flex items-start gap-3 max-sm:flex-col max-sm:gap-1">
                <Quote className="text-[#f77728] w-5 h-5 shrink-0" />
                <p className="text-[13px] leading-5 sm:text-sm sm:leading-6 text-gray-300">
                  {testimonial.content}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-3 max-sm:flex-col max-sm:items-start max-sm:gap-2">
                <div className="w-10 h-10 shrink-0 rounded-full bg-[#f77728] text-black flex items-center justify-center font-bold">
                  {testimonial.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <a
                    href={testimonial.reviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-sm text-white hover:text-[#f77728] transition-colors"
                  >
                    {testimonial.name}
                  </a>
                  <p className="mt-1 flex items-center gap-1 max-sm:flex-wrap text-xs text-gray-400">
                    <span>Google review · {testimonial.date}</span>
                    <Star
                      className="w-3 h-3 fill-[#f77728] text-[#f77728]"
                      aria-label="5 stars"
                    />
                    <span>5</span>
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
