import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Timepieces",
    count: "120+ Items",
    image:
      "https://images.unsplash.com/photo-1561634343-3a2787687046?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMG1pbmltYWx8ZW58MXx8fHwxNzc0NzkxNjM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    name: "Audio",
    count: "85+ Items",
    image:
      "https://images.unsplash.com/photo-1738920424218-3d28b951740a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwaGVhZHBob25lcyUyMHdoaXRlJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzQ3OTE2Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    name: "Footwear",
    count: "200+ Items",
    image:
      "https://images.unsplash.com/photo-1771726588700-e3baad15ae16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMHNuZWFrZXJzJTIwcHJvZHVjdHxlbnwxfHx8fDE3NzQ2NzcyMjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    name: "Accessories",
    count: "150+ Items",
    image:
      "https://images.unsplash.com/photo-1573586815845-50e357fa6b29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzdW5nbGFzc2VzJTIwcHJvZHVjdHxlbnwxfHx8fDE3NzQ3OTE2Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function Categories() {
  return (
    <section className="py-24 lg:py-32 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium tracking-wider uppercase text-neutral-500 mb-4">
            Explore
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Find exactly what you're looking for in our carefully organized
            collections
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group relative h-[350px] rounded-2xl overflow-hidden cursor-pointer border border-neutral-100 hover:border-neutral-200 transition-colors"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 via-neutral-900/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-between p-6">
                  {/* Top badge */}
                  <div className="flex justify-end">
                    <span className="px-3 py-1 text-xs font-medium bg-white/90 backdrop-blur-sm rounded-full">
                      {category.count}
                    </span>
                  </div>

                  {/* Bottom content */}
                  <div className="space-y-3">
                    <h3 className="text-3xl font-bold text-white tracking-tight">
                      {category.name}
                    </h3>

                    <motion.button
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-2 text-white font-medium"
                    >
                      <span>Explore Collection</span>
                      <motion.div
                        whileHover={{ rotate: 45 }}
                        transition={{ duration: 0.3 }}
                        className="p-1.5 rounded-full bg-white/20 backdrop-blur-sm"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </motion.div>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
