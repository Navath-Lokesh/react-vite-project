import { motion } from "framer-motion";
import { FadeInView } from "@/components/FadeInView";
import { TestimonialCard } from "@/components/TestimonialCard";

const testimonials = [
  {
    name: "Sarah Mitchell",
    company: "TechFlow Solutions",
    quote: "Growth Matrix transformed our digital presence completely. Our leads increased by 340% in just 6 months. Their data-driven approach is exactly what we needed.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    company: "Innovate Labs",
    quote: "The team at Growth Matrix understands modern marketing like no one else. They helped us achieve a 5x ROAS on our ad campaigns.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    company: "BrandCraft India",
    quote: "Working with Growth Matrix was a game-changer. Their strategic approach to influencer marketing helped us reach new audiences we never thought possible.",
    rating: 5,
  },
  {
    name: "David Park",
    company: "ScaleUp Ventures",
    quote: "The ROI we've seen since partnering with Growth Matrix has been incredible. They're not just an agency, they're true growth partners.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="hero-gradient py-20 lg:py-28 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#1DB954]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#3B82F6]/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInView className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            What Our Clients Say About Us
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what industry leaders have to say about working with Growth Matrix.
          </p>
        </FadeInView>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              name={testimonial.name}
              company={testimonial.company}
              quote={testimonial.quote}
              rating={testimonial.rating}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: "500+", label: "Clients Served" },
            { value: "10M+", label: "Leads Generated" },
            { value: "340%", label: "Avg. ROI Increase" },
            { value: "98%", label: "Client Retention" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl lg:text-4xl font-bold text-white mb-2">
                {stat.value}
              </p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
