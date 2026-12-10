"use client";
import { motion } from "motion/react";
import Card from "../components/card";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function Cards() {
  return (
    <motion.section
      id="portfolio"
      className="flex flex-col mt-6 md:flex-row md:gap-4"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.div className="flex-1" variants={cardVariants}>
        <Card
          src="/dry-cut.jpg"
          alt="Precision textured bob haircut in warm daylight"
          text="Dry-Cut Geometry"
          subText="Shaped to natural fall with clean air-dry."
        />
      </motion.div>
      <motion.div className="flex-1" variants={cardVariants}>
        <Card
          src="/amber-hair.jpg"
          alt="Dimensional warm amber balayage hair with glossy shine"
          text="Amber Bond Gloss"
          subText="Lived-in hand painting with amino bond protection."
        />
      </motion.div>
      <motion.div className="flex-1" variants={cardVariants}>
        <Card
          src="/curly-hair-waves.jpg"
          alt="Defined natural curls shaped by dry-cutting"
          text="Curl Architecture"
          subText="Curl-by-curl carving and hydration reset."
        />
      </motion.div>
    </motion.section>
  );
}
