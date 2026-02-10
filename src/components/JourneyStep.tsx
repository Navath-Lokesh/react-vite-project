import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface JourneyStepProps {
  icon: LucideIcon;
  title: string;
  description: string;
  isActive?: boolean;
  delay?: number;
}

export function JourneyStep({
  icon: Icon,
  title,
  description,
  isActive = false,
  delay = 0,
}: JourneyStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="flex flex-col items-center text-center"
    >
      <motion.div
        whileHover={{ scale: 1.1 }}
        className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${
          isActive
            ? "bg-[#1DB954] shadow-lg shadow-[#1DB954]/30"
            : "bg-white border-2 border-gray-200 hover:border-[#1DB954]"
        }`}
      >
        <Icon
          className={`w-7 h-7 ${isActive ? "text-white" : "text-gray-600"}`}
          strokeWidth={2}
        />
      </motion.div>
      <h4 className="font-semibold text-gray-900 mb-1">{title}</h4>
      <p className="text-sm text-gray-500 max-w-[120px]">{description}</p>
    </motion.div>
  );
}
