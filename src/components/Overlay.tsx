"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function Overlay({ progress }: { progress: MotionValue<number> }) {
  // 0% -> center (opacity max at 0 - 0.2, fade out by 0.3)
  const opacity1 = useTransform(progress, [0, 0.2, 0.3], [1, 1, 0]);
  const y1 = useTransform(progress, [0, 0.3], [0, -100]);

  // 30% -> left (opacity max at 0.3 - 0.5, fade out by 0.6)
  const opacity2 = useTransform(progress, [0.3, 0.4, 0.5, 0.6], [0, 1, 1, 0]);
  const y2 = useTransform(progress, [0.3, 0.6], [100, -100]);

  // 60% -> right (opacity max at 0.6 - 0.8, fade out by 0.9)
  const opacity3 = useTransform(progress, [0.6, 0.7, 0.8, 0.9], [0, 1, 1, 0]);
  const y3 = useTransform(progress, [0.6, 0.9], [100, -100]);

  return (
    <div className="absolute inset-0 z-10 text-white font-sans pointer-events-none">
      {/* 0% Center */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex items-center justify-center p-8"
      >
        <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-center drop-shadow-lg">
          Hi, I'm<br />
          <span className="text-gray-400 font-medium">Monish Kanth R S</span>
        </h1>
      </motion.div>

      {/* 30% Left */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex items-center justify-start p-8 md:p-32"
      >
        <h2 className="text-3xl md:text-6xl font-semibold max-w-2xl leading-tight lg:leading-snug drop-shadow-lg">
          I build Master Data Management<br />Solution
        </h2>
      </motion.div>

      {/* 60% Right */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex items-center justify-end p-8 md:p-32 text-right"
      >
        <h2 className="text-3xl md:text-6xl font-semibold max-w-2xl leading-tight lg:leading-snug drop-shadow-lg text-gray-200">
          Semarchy<br />Xdm Developer
        </h2>
      </motion.div>
    </div>
  );
}
