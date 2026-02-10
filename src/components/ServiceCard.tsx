import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  iconBgColor?: string;
  delay?: number;
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  iconBgColor = "bg-[#1DB954]/10",
  delay = 0,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-xl transition-shadow duration-300"
    >
      <motion.div
        className={`w-14 h-14 ${iconBgColor} rounded-xl flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300`}
        whileHover={{ rotate: 5 }}
      >
        <Icon className="w-7 h-7 text-[#1DB954]" strokeWidth={2} />
      </motion.div>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </motion.div>
  );
}
