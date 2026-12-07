import Image from "next/image";

export default function Card({ text, subText, src, alt }) {
  return (
    <div className="flex flex-col flex-1 gap-2 p-2 my-4 border border-card-border rounded-2xl">
      <div className="relative w-full aspect-4/5 overflow-hidden">
        <Image
          alt={alt}
          src={src}
          fill
          className="object-cover p-1 rounded-2xl"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <h2 className="mt-2">{text}</h2>
      <p className="mt-1">{subText}</p>
    </div>
  );
}
