"use client";
import { motion } from "motion/react";

const buttonStyles = {
  primary: {
    background: "bg-primary",
    text: "text-white-regular",
  },
  secondary: {
    background: "bg-secondary",
    text: "text-white-regular",
  },
  outline: {
    background: "bg-transparent",
    text: "text-primary",
  },
  white: {
    background: "bg-white",
    text: "text-primary",
  },
};

export default function Button({ text, variant = "primary", border = false }) {
  const styles = buttonStyles[variant] ?? buttonStyles.primary;

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      type="button"
      className={`
        inline-flex items-center justify-center cursor-pointer
        ${styles.background}
        ${styles.text}
        font-semibold px-4.5 py-2.5
        rounded-xl text-sm
        ${border ? "border border-card-border" : ""}
        md:px-6 md:py-3 md:rounded-3xl
      `}
    >
      {text}
    </motion.button>
  );
}
