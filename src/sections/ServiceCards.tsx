import { Megaphone, Users, Zap, BarChart3 } from "lucide-react";
import { ServiceCard } from "@/components/ServiceCard";
import { FadeInView } from "@/components/FadeInView";

const services = [
  {
    icon: Megaphone,
    title: "Paid Media",
    description: "Get sales strategy using multiple channels to maximize your reach and ROI.",
  },
  {
    icon: Users,
    title: "Influencer Marketing",
    description: "Connect with creators who authentically represent your brand and drive engagement.",
  },
  {
    icon: Zap,
    title: "Performance Creative",
    description: "Plan push notifications and optimize feed leads for maximum conversion.",
  },
  {
    icon: BarChart3,
    title: "Analytics & CRO",
    description: "Campaign mind strategy with data-driven insights to optimize every touchpoint.",
  },
];

export function ServiceCards() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInView className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Our Core Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive digital marketing solutions designed to accelerate your growth
          </p>
        </FadeInView>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
