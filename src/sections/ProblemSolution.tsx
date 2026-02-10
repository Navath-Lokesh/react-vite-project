import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeInView } from "@/components/FadeInView";
import { FloatingElement } from "@/components/FloatingElement";

export function ProblemSolution() {
  return (
    <section className="bg-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <FadeInView direction="left" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 text-[#1DB954] font-medium"
            >
              <Sparkles className="w-5 h-5" />
              <span>An agency that actually delivers</span>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Tired of Marketing that Doesn&apos;t Move the Needle?
            </h2>

            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                You&apos;re running campaigns, publishing content and spending on ads. But your sales team is still asking where the leads are. Your pipeline is unpredictable and your CAC keeps climbing.
              </p>
              <p>
                We get it. You need tangible results, not vanity metrics. Growth Matrix turns your paid media investment into measurable pipeline and real revenue growth.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button
                size="lg"
                className="bg-[#1DB954] hover:bg-[#16a34a] text-white font-semibold px-8 py-6 text-base group"
              >
                Free Audit
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </FadeInView>

          {/* Right - Image */}
          <FadeInView direction="right" className="relative">
            <div className="relative">
              <img
                src="/images/business-growth.jpg"
                alt="Business Growth Visualization"
                className="rounded-3xl shadow-2xl w-full"
              />
              
              {/* Floating elements */}
              <FloatingElement
                className="absolute -top-4 -right-4"
                delay={0.3}
                distance={8}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="bg-white rounded-2xl p-4 shadow-xl border border-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#1DB954] rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">+</span>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">247%</p>
                      <p className="text-sm text-gray-500">ROI Increase</p>
                    </div>
                  </div>
                </motion.div>
              </FloatingElement>

              <FloatingElement
                className="absolute -bottom-4 -left-4"
                delay={0.6}
                distance={6}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="bg-[#1DB954] text-white rounded-2xl p-4 shadow-xl shadow-[#1DB954]/30"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">$</span>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">2.4M</p>
                      <p className="text-sm text-white/80">Revenue Generated</p>
                    </div>
                  </div>
                </motion.div>
              </FloatingElement>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
