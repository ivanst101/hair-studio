"use client";
import Image from "next/image";
import Link from "next/link";
import Button from "../components/button";
import { useState } from "react";
import { Menu } from "lucide-react";
import { X } from "lucide-react";

export default function MainHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className={`flex ${isOpen ? "flex-wrap" : "flex-nowrap"} justify-between items-center gap-6 mt-4 mb-4`}
    >
      <div className="order-1 justify-start">
        <Image
          src="/logo.svg"
          width={200}
          height={200}
          className="md:block"
          alt="Kestrel Hair Studio logo"
        />
      </div>

      <nav className="hidden md:flex md:order-2 md:gap-4">
        <Link href="#">Portfolio</Link>
        <Link href="#">Services</Link>
        <Link href="#">Craft</Link>
        <Link href="#">Studio</Link>
      </nav>

      <button className="order-3 md:hidden" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X /> : <Menu />}
      </button>

      {isOpen && (
        <nav className="order-4 flex w-full flex-col gap-4 items-center md:hidden">
          <Link href="#">Portfolio</Link>
          <Link href="#">Services</Link>
          <Link href="#">Craft</Link>
          <Link href="#">Studio</Link>
        </nav>
      )}

      <div className="order-2 ml-auto flex gap-3 md:order-3 md:ml-0">
        <button className="hidden lg:block">
          Open Today - 9:00 AM - 7:00 PM
        </button>
        <Link href="#">
          <Button text="Book a Chair" />
        </Link>
      </div>
    </header>
  );
}
