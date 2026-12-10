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
      className={`flex ${isOpen ? "flex-wrap" : "flex-nowrap"} grow justify-between items-center gap-3 md:gap-5 mt-4 mb-4`}
    >
      <div className="order-1 justify-start md:flex-1">
        <Image
          src="/logo.svg"
          width={100}
          height={100}
          className="md:block"
          alt="Kestrel Hair Studio logo"
        />
      </div>

      <nav className="hidden md:flex md:flex-1 md:order-2 md:gap-4">
        <Link href="#portfolio">Portfolio</Link>
        <Link href="#services">Services</Link>
        <Link href="#work">Craft</Link>
        <Link href="#waves">Studio</Link>
        <Link href="#contact">Contact</Link>
      </nav>

      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="order-3 md:hidden"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? (
          <div className="bg-white p-1 rounded-2xl border border-card-border">
            <X />
          </div>
        ) : (
          <div className="bg-white p-1 rounded-2xl border border-card-border">
            <Menu />
          </div>
        )}
      </button>

      {isOpen && (
        <nav className="order-4 flex w-full flex-col gap-4 items-center md:hidden">
          <Link href="#portfolio">Portfolio</Link>
          <Link href="#services">Services</Link>
          <Link href="#work">Craft</Link>
          <Link href="#waves">Studio</Link>
          <Link href="#contact">Contact</Link>
        </nav>
      )}

      <div className="order-2 ml-auto flex gap-3 md:flex-1 md:order-3 md:ml-0">
        <button className="hidden lg:block">
          Open Today - 9:00 AM - 7:00 PM
        </button>
        <Link href="#">
          <Button variant="primary" text="Book a Chair" border={false} />
        </Link>
      </div>
    </header>
  );
}
