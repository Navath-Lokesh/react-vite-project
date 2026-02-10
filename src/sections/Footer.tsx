import { motion } from "framer-motion";
import { 
  TrendingUp, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Youtube, 
  Instagram 
} from "lucide-react";
import { FadeInView } from "@/components/FadeInView";

const footerLinks = {
  services: [
    "Digital Marketing Strategy",
    "SEO",
    "Digital PR",
    "PPC",
    "Paid Social",
    "Influencer Marketing",
    "Instagram Influencers",
    "Content Creation",
    "Digital PR",
    "Content Marketing",
  ],
  quickLinks: [
    "About Us",
    "Our Work",
    "Our Awards",
    "Blog",
    "Careers",
    "Contact us",
  ],
  industries: [
    "Direct To Consumer",
    "Mobile Applications",
    "White Label",
    "Ecommerce",
    "SaaS",
    "Hospitality",
    "Fintech",
    "Travel",
    "Luxury",
    "Finance & Professional",
    "B2B",
  ],
  solutions: [
    "Ads Design",
    "Web & App Services",
    "Logo & Branding",
    "UI/UX",
    "Webflow",
    "WordPress",
    "E-Commerce",
    "Creative",
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-6 gap-12 lg:gap-8 mb-16">
          {/* Contact Info */}
          <FadeInView className="lg:col-span-2 space-y-6">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#1DB954] rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-white">Growth Matrix</span>
            </a>

            <div className="space-y-4">
              <div>
                <p className="text-gray-500 text-sm mb-1">Drop us an email</p>
                <a 
                  href="mailto:hello@growthmatrix.com" 
                  className="text-white text-lg font-medium hover:text-[#1DB954] transition-colors"
                >
                  hello@growthmatrix.com
                </a>
              </div>
              <p className="text-gray-500 text-sm">
                For new business enquiries, use our{" "}
                <a href="#" className="text-[#1DB954] hover:underline">
                  Get In Touch
                </a>{" "}
                form to submit your brief and receive the quickest response.
              </p>
            </div>

            {/* Locations */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#1DB954] mt-0.5" />
                <div>
                  <p className="text-white font-medium">Bangalore</p>
                  <p className="text-gray-500 text-sm">
                    Brigade East Bengaluru, 20 St.<br />
                    Thomas Town, London, 560 084, IN
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#1DB954] mt-0.5" />
                <div>
                  <p className="text-white font-medium">Hyderabad</p>
                  <p className="text-gray-500 text-sm">
                    100 West Street New York, New York,<br />
                    10013, USA
                  </p>
                </div>
              </div>
            </div>
          </FadeInView>

          {/* Services */}
          <FadeInView delay={0.1} className="space-y-4">
            <h3 className="text-[#1DB954] font-semibold">Our Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-gray-500 text-sm hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </FadeInView>

          {/* Quick Links */}
          <FadeInView delay={0.2} className="space-y-4">
            <h3 className="text-[#3B82F6] font-semibold">Quick Link</h3>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-gray-500 text-sm hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </FadeInView>

          {/* Industries */}
          <FadeInView delay={0.3} className="space-y-4">
            <h3 className="text-[#8B5CF6] font-semibold">Industries</h3>
            <ul className="space-y-2">
              {footerLinks.industries.map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-gray-500 text-sm hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </FadeInView>

          {/* Solutions */}
          <FadeInView delay={0.4} className="space-y-4">
            <h3 className="text-[#F97316] font-semibold">Solutions</h3>
            <ul className="space-y-2">
              {footerLinks.solutions.map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-gray-500 text-sm hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </FadeInView>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#1DB954] hover:text-white transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            {/* Badges */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-white/5 rounded-lg px-4 py-2">
                <span className="text-white font-semibold">Google</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
              <span>|</span>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <span>|</span>
              <a href="#" className="hover:text-white transition-colors">Our Policies</a>
              <span>|</span>
              <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
