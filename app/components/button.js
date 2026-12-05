export default function Button({ text }) {
  return (
    <button className="text-white-regular bg-primary px-6 py-3 rounded-3xl font-semibold">
      {text}
    </button>
  );
}

{
  /* <header className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 items-center gap-6 mt-4 mb-4">
  <div className="flex justify-center md:col-start-1 md:row-start-1 lg:justify-start">
    <Image
      src="/logo.svg"
      width={200}
      height={200}
      className="md:block"
      alt="Kestrel Hair Studio logo"
    />
  </div>

  <nav className="hidden md:flex flex-row flex-wrap items-center justify-center gap-3 md:col-start-2 md:row-start-1 lg:col-start-2 lg:gap-5">
    <Link href="#">Portfolio</Link>
    <Link href="#">Services</Link>
    <Link href="#">Craft</Link>
    <Link href="#">Studio</Link>
  </nav>

  <button
    className="justify-self-end col-start-3 md:hidden"
    onClick={() => setIsOpen(!isOpen)}
  >
    {isOpen ? <X /> : <Menu />}
  </button>

  {isOpen && (
    <nav className="flex flex-col items-center gap-3 md:hidden">
      <Link href="#">Portfolio</Link>
      <Link href="#">Services</Link>
      <Link href="#">Craft</Link>
      <Link href="#">Studio</Link>
    </nav>
  )}

  <div className="flex items-center justify-center col-start-2 md:col-span-2 md:justify-center lg:col-span-1 lg:justify-end gap-5">
    <button className="hidden lg:block">Open Today - 9:00 AM - 7:00 PM</button>
    <Link href="#">
      <Button text="Book a Chair" />
    </Link>
  </div>
</header>; */
}
