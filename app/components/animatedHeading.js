"use client";
import { motion } from "motion/react";

export default function AnimatedHeading({ text }) {
  return (
    <h1 className="flex flex-wrap gap-3 relative z-10">
      {text.split(" ").map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ filter: "blur(12px)", opacity: 0, y: 10 }}
          whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.15 }}
          className="tracking-tight"
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}
