import { motion } from "framer-motion";
import { GradientText } from "@/components/GradientText";

export function Discoverability() {
  return (
    <section className="bg-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-medium text-gray-900 mb-2"
          >
            If your brand is not discoverable,
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight">
              <GradientText animated className="inline-block">
                YOU WILL LOSE AT
              </GradientText>
            </h2>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mt-1">
              <GradientText animated className="inline-block">
                SEARCH
              </GradientText>
            </h2>
          </motion.div>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 mx-auto w-32 h-1 bg-gradient-to-r from-[#1DB954] via-[#3B82F6] to-[#8B5CF6] rounded-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
