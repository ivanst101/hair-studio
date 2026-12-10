import Image from "next/image";

export default function Banner() {
  return (
    <section
      id="waves"
      className="relative flex min-h-125 md:min-h-112 items-center p-6 md:p-12 my-4 rounded-2xl overflow-hidden"
    >
      <Image
        src="/wavy-hair.jpg"
        alt="Woman with wavy hair"
        fill
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-linear-to-b from-[#f5eee5]/85 via-[#f5eee5]/75 to-[#f5eee5]/30 md:bg-linear-to-r md:from-[#f5eee5]/95 md:via-[#f5eee5]/75 md:to-transparent" />

      <div className="relative z-10 max-w-xl">
        <span className="text-[#45372f] uppercase tracking-[0.2em] text-xs md:text-sm">
          Hair inspiration
        </span>

        <h4 className="text-3xl md:text-4xl font-semibold mt-3 mb-5">
          Effortless Beach Waves
        </h4>

        <p className="text-[#45372f] text-sm md:text-base leading-relaxed">
          Wavy hairstyles are a timeless favorite because they add effortless
          volume, softness, and movement to any hair length. Discover a style
          that combines natural volume with refined elegance.
        </p>
      </div>
    </section>
  );
}
