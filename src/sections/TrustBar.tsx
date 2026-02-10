import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export function TrustBar() {
  return (
    <section className="bg-white py-6 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-3"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <CheckCircle className="w-6 h-6 text-[#1DB954]" />
          </motion.div>
          <span className="text-gray-700 font-medium">
            Trusted by brands to scale traffic, leads, and revenue.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
