import { Search, ShoppingBag, User, Menu } from "lucide-react";
import { motion } from "motion/react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-neutral-200"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="text-xl font-semibold tracking-tight text-neutral-900"
          >
            DRK
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {["New", "Shop", "Collections", "About"].map((item) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ y: -1 }}
                className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-neutral-600" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
              aria-label="Account"
            >
              <User className="w-5 h-5 text-neutral-600" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full hover:bg-neutral-100 transition-colors relative"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5 text-neutral-600" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-neutral-900 text-white text-xs rounded-full flex items-center justify-center">
                3
              </span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="md:hidden p-2 rounded-full hover:bg-neutral-100 transition-colors"
              aria-label="Menu"
            >
              <Menu className="w-5 h-5 text-neutral-600" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
