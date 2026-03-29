import { motion } from "motion/react";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const footerLinks = {
  Shop: ["New Arrivals", "Best Sellers", "Sale", "Collections"],
  Company: ["About Us", "Careers", "Press", "Sustainability"],
  Support: ["Contact", "FAQ", "Shipping", "Returns"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

const socialLinks = [
  { Icon: Instagram, label: "Instagram", href: "#" },
  { Icon: Facebook, label: "Facebook", href: "#" },
  { Icon: Twitter, label: "Twitter", href: "#" },
  { Icon: Youtube, label: "YouTube", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4 space-y-6"
            >
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold tracking-tight">DRK</h3>
                <p className="text-neutral-400 leading-relaxed max-w-md">
                  Elevating your lifestyle with premium products that blend
                  timeless elegance and modern innovation.
                </p>
              </div>

              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map(({ Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2.5 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                    aria-label={label}
                  >
                    <Icon className="w-5 h-5 text-neutral-400 hover:text-white transition-colors" />
                  </motion.a>
                ))}
              </div>

              {/* Contact Info */}
              <div className="space-y-3 pt-4">
                <div className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors cursor-pointer">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">hello@luxe.com</span>
                </div>
                <div className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors cursor-pointer">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors cursor-pointer">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">123 Luxury Ave, NYC 10001</span>
                </div>
              </div>
            </motion.div>

            {/* Links Sections */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {Object.entries(footerLinks).map(
                  ([category, links], categoryIndex) => (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                      className="space-y-4"
                    >
                      <h4 className="font-semibold text-white text-sm uppercase tracking-wider">
                        {category}
                      </h4>
                      <ul className="space-y-3">
                        {links.map((link) => (
                          <li key={link}>
                            <a
                              href="#"
                              className="text-neutral-400 hover:text-white transition-colors text-sm"
                            >
                              {link}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-12 border-t border-neutral-800"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h4 className="text-xl font-semibold mb-2">Stay Updated</h4>
              <p className="text-neutral-400 text-sm">
                Subscribe to get special offers and updates
              </p>
            </div>

            <div className="w-full lg:w-auto">
              <div className="flex gap-2 w-full lg:w-[400px]">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3 bg-neutral-800 border border-neutral-700 rounded-full text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-600 transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3 bg-white text-neutral-900 rounded-full font-medium hover:bg-neutral-100 transition-colors whitespace-nowrap"
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-8 border-t border-neutral-800"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-400">
            <p>© 2026 DRK. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
