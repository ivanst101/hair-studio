"use client";
import { motion } from "motion/react";

export default function AnimatedHeaeding({ text }) {
  return (
    <div className="flex flex-wrap gap-3 relative z-10">
      {text.split(" ").map((word, i) => (
        <motion.h1
          key={i}
          initial={{ filter: "blur(12px)", opacity: 0, y: 10 }}
          whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.1 }}
          className="tracking-tight"
        >
          {word}
        </motion.h1>
      ))}
    </div>
  );
}
