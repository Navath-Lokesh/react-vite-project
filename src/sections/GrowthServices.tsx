import { motion } from "framer-motion";
import { 
  Target, 
  Search, 
  DollarSign, 
  Megaphone, 
  Monitor, 
  MousePointer 
} from "lucide-react";
import { FadeInView } from "@/components/FadeInView";
import type { LucideIcon } from "lucide-react";

interface ServiceCategoryProps {
  icon: LucideIcon;
  title: string;
  items: string[];
  delay?: number;
}

function ServiceCategory({ icon: Icon, title, items, delay = 0 }: ServiceCategoryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <div className="flex items-center gap-3 mb-4">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="w-10 h-10 bg-[#1DB954]/10 rounded-lg flex items-center justify-center group-hover:bg-[#1DB954]/20 transition-colors"
        >
          <Icon className="w-5 h-5 text-[#1DB954]" />
        </motion.div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: delay + index * 0.05 }}
            className="text-gray-600 text-sm hover:text-[#1DB954] transition-colors cursor-default"
          >
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

const serviceCategories = [
  {
    icon: Target,
    title: "Strategy",
    items: ["Digital Marketing Strategy", "In-Housing Support", "Media Planning", "Inbound Marketing", "Creative"],
  },
  {
    icon: Search,
    title: "SEO",
    items: ["SEO Consultancy", "Ecommerce SEO", "International SEO", "Technical SEO"],
  },
  {
    icon: DollarSign,
    title: "Paid Media",
    items: ["PPC & Paid Search", "Paid Social", "Paid Shopping", "Google Shopping"],
  },
  {
    icon: Megaphone,
    title: "Digital PR & Content",
    items: ["Building Thought Leaders", "Creative Campaigns", "Content Marketing", "Reactive PR"],
  },
  {
    icon: Monitor,
    title: "Media Solutions",
    items: ["Media Measurement", "Analytics", "Marketing Data Stack", "Google Marketing Platform"],
  },
  {
    icon: MousePointer,
    title: "Digital Experience",
    items: ["Conversion Rate Optimization", "Behavioural Science", "User Research", "Marketing Automation"],
  },
];

export function GrowthServices() {
  return (
    <section id="services" className="bg-gray-50 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left Column - Title */}
          <FadeInView className="lg:col-span-1">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Growth
              <span className="text-[#1DB954]"> Services</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We offer integrated marketing solutions that help brands grow. From strategy to execution, we cover every aspect of your digital presence.
            </p>
          </FadeInView>

          {/* Right Column - Services Grid */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((category, index) => (
              <ServiceCategory
                key={category.title}
                icon={category.icon}
                title={category.title}
                items={category.items}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
