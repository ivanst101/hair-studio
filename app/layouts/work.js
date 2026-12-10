"use client";
import { motion } from "motion/react";
import Card from "../components/card";

export default function Work() {
  return (
    <>
      <h2 id="work" className="mt-8">
        Signature work & technique
      </h2>
      <p className="mt-2">
        Every silhouette and color formula is built to grow out cleanly between
        visits, without daily heat styling.
      </p>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="flex flex-col md:flex-row md:gap-4"
      >
        <Card
          src="/bob-haircut.jpg"
          alt="Structured French Bob"
          text="Structured French Bob"
          subText="Carved dry to follow crown growth and natural density, so the jawline frame holds its shape for ten weeks."
        />
        <Card
          src="/copper-amber-hair.jpeg"
          alt="Copper-Amber Melt"
          text="Copper-Amber Melt"
          subText="Hand-painted clay lightener buffered with amino bond-builders for seamless root transitions and mirror shine."
        />
      </motion.div>
    </>
  );
}
