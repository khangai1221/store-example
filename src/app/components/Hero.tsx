import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Text animations based on scroll
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3, 0.6], [0, 1, 0.8]);
  const textScale = useTransform(scrollYProgress, [0, 0.3], [0.9, 1]);

  // Background text layers
  const bgText1Y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const bgText1Opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.5],
    [0, 0.4, 0.2],
  );

  const bgText2Y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const bgText2Opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.6],
    [0, 0.3, 0.15],
  );

  // DRK text animation - behind shoes (fades out)
  const drkBehindY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["0%", "0%", "-30%"],
  );
  const drkBehindOpacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5],
    [1, 0.5, 0],
  );
  const drkBehindScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.9]);

  // DRK text animation - in front of shoes (fades in)
  const drkFrontY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["0%", "0%", "-30%"],
  );
  const drkFrontOpacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5, 0.8, 1],
    [0, 0, 0.5, 1, 0.6],
  );
  const drkFrontScale = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5],
    [0.9, 0.95, 1],
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[200vh] bg-white overflow-hidden"
    >
      {/* Fixed Product Image - Foreground */}
      <div className="sticky top-0 h-screen flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20"
        >
          {/* Subtle glow effect behind product */}
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-200/50 via-neutral-100/30 to-neutral-200/50 blur-3xl scale-150" />

          {/* DRK Text behind shoes (fades out) - Dark themed */}
          <motion.div
            style={{
              y: drkBehindY,
              opacity: drkBehindOpacity,
              scale: drkBehindScale,
            }}
            className="absolute inset-0 flex items-center justify-center z-0"
          >
            <h1 className="text-[20vw] lg:text-[25vw] font-black text-neutral-900 tracking-tighter leading-none select-none">
              DRK
            </h1>
          </motion.div>

          {/* Product image */}
          <img
            src="/src/app/images/shoes.png"
            alt="Premium Shoes"
            className="relative z-10 w-[500px] h-[500px] lg:w-[700px] lg:h-[700px] object-contain"
            style={{
              filter: "drop-shadow(0 0 1px rgba(0,0,0,0.1))",
              imageRendering: "-webkit-optimize-contrast",
              backfaceVisibility: "hidden",
              WebkitFontSmoothing: "subpixel-antialiased",
              maxWidth: "100%",
            }}
          />

          {/* DRK Text in front of shoes (fades in) - Dark themed */}
          <motion.div
            style={{
              y: drkFrontY,
              opacity: drkFrontOpacity,
              scale: drkFrontScale,
            }}
            className="absolute inset-0 flex items-center justify-center z-30"
          >
            <h1 className="text-[20vw] lg:text-[25vw] font-black text-neutral-900 tracking-tighter leading-none select-none">
              DRK
            </h1>
          </motion.div>
        </motion.div>
      </div>

      {/* Background Text Layers */}
      <div className="absolute inset-0 z-10">
        {/* Large background text - Layer 1 */}
        <motion.div
          style={{ y: bgText1Y, opacity: bgText1Opacity }}
          className="absolute top-[20%] left-0 right-0 text-center"
        >
          <h2 className="text-[15vw] lg:text-[20vw] font-bold text-neutral-100 tracking-tight leading-none select-none">
            PREMIUM
          </h2>
        </motion.div>

        {/* Large background text - Layer 2 */}
        <motion.div
          style={{ y: bgText2Y, opacity: bgText2Opacity }}
          className="absolute top-[40%] left-0 right-0 text-center"
        >
          <h2 className="text-[15vw] lg:text-[20vw] font-bold text-neutral-100 tracking-tight leading-none select-none">
            COLLECTION
          </h2>
        </motion.div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-30 h-screen flex flex-col items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Small label */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm font-medium tracking-wider uppercase text-neutral-500"
          >
            New Collection 2026
          </motion.p>

          {/* Main heading */}
          <motion.h1
            style={{ y: textY, opacity: textOpacity, scale: textScale }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-neutral-900"
          >
            Premium
            <br />
            <span className="text-neutral-400">Collection</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto leading-relaxed"
          >
            Discover our curated selection of premium products designed for the
            modern lifestyle.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-neutral-900 text-white rounded-full font-medium text-base hover:bg-neutral-800 transition-colors"
            >
              Shop Now
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 text-neutral-900 rounded-full font-medium text-base border border-neutral-300 hover:border-neutral-400 hover:bg-neutral-50 transition-colors"
            >
              Learn More
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-neutral-300 rounded-full p-1"
        >
          <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full mx-auto" />
        </motion.div>
      </motion.div>

      {/* Additional scroll content to enable parallax */}
      <div className="h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6 px-6"
        >
          <h3 className="text-4xl lg:text-5xl font-bold text-neutral-900 tracking-tight">
            Crafted for Excellence
          </h3>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Every detail matters. Our products are designed with precision and
            care to deliver exceptional quality.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
