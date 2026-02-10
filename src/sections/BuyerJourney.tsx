import { motion } from "framer-motion";
import { Eye, Search, Lightbulb, Package, CheckCircle } from "lucide-react";
import { FadeInView } from "@/components/FadeInView";
import { JourneyStep } from "@/components/JourneyStep";

const journeySteps = [
  { icon: Eye, title: "Unaware", description: "No knowledge of problem" },
  { icon: Search, title: "Problem Aware", description: "Recognizes the issue" },
  { icon: Lightbulb, title: "Solution Aware", description: "Knows solutions exist" },
  { icon: Package, title: "Product Aware", description: "Compares options" },
  { icon: CheckCircle, title: "Most Aware", description: "Ready to purchase" },
];

export function BuyerJourney() {
  return (
    <section className="bg-gray-50 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <FadeInView direction="left" className="relative">
            <div className="relative">
              <img
                src="/images/journey-person.jpg"
                alt="Business Professional"
                className="rounded-3xl shadow-2xl w-full max-w-md mx-auto"
              />
              {/* Decorative elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 w-24 h-24 bg-[#1DB954]/20 rounded-full blur-xl"
              />
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#3B82F6]/20 rounded-full blur-xl"
              />
            </div>
          </FadeInView>

          {/* Right - Journey */}
          <div className="space-y-8">
            <FadeInView>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Buyer Journey
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Understanding where your customers are in their journey helps us create targeted campaigns that convert at every stage.
              </p>
            </FadeInView>

            {/* Journey Steps */}
            <div className="relative">
              {/* Connecting Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-gray-200 via-[#1DB954]/30 to-gray-200 origin-left hidden lg:block"
              />

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                {journeySteps.map((step, index) => (
                  <JourneyStep
                    key={step.title}
                    icon={step.icon}
                    title={step.title}
                    description={step.description}
                    isActive={index === journeySteps.length - 1}
                    delay={0.3 + index * 0.15}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
