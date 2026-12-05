export default function Button({ text }) {
  return (
    <button className="inline-flex items-center justify-center text-white-regular bg-primary font-semibold px-4 py-2 rounded-xl text-sm md:px-6 md:py-3 md:rounded-3xl">
      {text}
    </button>
  );
}
