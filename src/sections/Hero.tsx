import { motion } from "framer-motion";
import { Sparkles, Check, ArrowRight, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedText } from "@/components/AnimatedText";
import { FloatingElement } from "@/components/FloatingElement";

export function Hero() {
  return (
    <section className="relative min-h-screen hero-gradient overflow-hidden pt-[72px]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#1DB954]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#3B82F6]/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Badge className="bg-white/10 text-white border-white/20 px-4 py-2 text-sm font-medium backdrop-blur-sm">
                <Sparkles className="w-4 h-4 mr-2 text-[#1DB954]" />
                Growth isn&apos;t luck, it&apos;s strategy.
              </Badge>
            </motion.div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
                <AnimatedText text="Scale Your Brand 10x" delay={0.2} />
              </h1>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#1DB954] via-[#3B82F6] to-[#8B5CF6]">
                  <AnimatedText text="With Data-Driven" delay={0.4} />
                </span>
              </h1>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
                <AnimatedText text="Digital Marketing" delay={0.6} />
              </h1>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg text-gray-400 max-w-lg leading-relaxed"
            >
              AI-powered paid media & micro-influencer campaigns that deliver measurable growth.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                className="bg-[#1DB954] hover:bg-[#16a34a] text-white font-semibold px-8 py-6 text-base group"
              >
                Get Free Growth Audit
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-6 text-base"
              >
                View Case Studies
              </Button>
            </motion.div>

            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 text-gray-400"
            >
              <div className="w-6 h-6 bg-[#1DB954]/20 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-[#1DB954]" />
              </div>
              <span className="text-sm">
                Trusted by brands to scale traffic, leads, and revenue.
              </span>
            </motion.div>
          </div>

          {/* Right Content - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden">
                <img
                  src="/images/hero-person.jpg"
                  alt="Growth Strategist"
                  className="w-full h-auto object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 via-transparent to-transparent" />
              </div>

              {/* Floating Stats Card */}
              <FloatingElement
                className="absolute -bottom-4 -left-4 lg:-left-8"
                delay={0.5}
                distance={8}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="bg-white rounded-2xl p-4 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#1DB954]/10 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-[#1DB954]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Growth Strategist</p>
                      <p className="font-semibold text-gray-900">7+ Years Experience</p>
                    </div>
                  </div>
                </motion.div>
              </FloatingElement>

              {/* Floating Badge */}
              <FloatingElement
                className="absolute -top-4 -right-4 lg:-right-8"
                delay={0.8}
                distance={6}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                  className="bg-[#1DB954] text-white rounded-full px-4 py-2 shadow-lg shadow-[#1DB954]/30"
                >
                  <span className="text-sm font-semibold">10x Growth</span>
                </motion.div>
              </FloatingElement>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
