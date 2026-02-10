import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  company: string;
  quote: string;
  rating: number;
  delay?: number;
}

export function TestimonialCard({
  name,
  company,
  quote,
  rating,
  delay = 0,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4 }}
      className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 min-w-[380px] hover:border-[#1DB954]/30 transition-all duration-300"
    >
      <Quote className="absolute top-6 right-6 w-10 h-10 text-[#1DB954]/20 group-hover:text-[#1DB954]/40 transition-colors" />
      
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-600"
            }`}
          />
        ))}
      </div>
      
      <p className="text-gray-300 text-lg leading-relaxed mb-6">"{quote}"</p>
      
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1DB954] to-[#3B82F6] flex items-center justify-center text-white font-semibold">
          {name.charAt(0)}
        </div>
        <div>
          <p className="text-white font-semibold">{name}</p>
          <p className="text-gray-400 text-sm">{company}</p>
        </div>
      </div>
    </motion.div>
  );
}
