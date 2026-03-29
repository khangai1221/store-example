import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-neutral-900">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Heading */}
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Join the Elite
          </h2>

          {/* Subtitle */}
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Experience exclusive access to limited editions, early releases, and
            personalized recommendations
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group px-8 py-4 bg-white text-neutral-900 rounded-full font-medium text-base hover:bg-neutral-100 transition-colors flex items-center gap-2"
            >
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 text-white rounded-full font-medium text-base border border-neutral-700 hover:border-neutral-600 hover:bg-neutral-800 transition-colors"
            >
              Learn More
            </motion.button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12 border-t border-neutral-800">
            {[
              { label: "Premium Products", value: "5000+" },
              { label: "Happy Customers", value: "50K+" },
              { label: "Countries", value: "120+" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="space-y-2"
              >
                <div className="text-3xl lg:text-4xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-neutral-500 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
