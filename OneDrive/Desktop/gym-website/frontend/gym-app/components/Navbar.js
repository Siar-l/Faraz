"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/kurse", label: "Kurse" },
  { href: "/trainers", label: "Trainers" },
  { href: "/kundigung&kontakt", label: "Kundigungen & Kontakt" },
  { href: "/login", label: "Login" },
];

export function Navbar() {
  const [show, setShow] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScroll && currentScroll > 100) {
        // runter scrollen → verstecken
        setShow(false);
      } else {
        // hoch scrollen → zeigen
        setShow(true);
      }

      setLastScroll(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  useEffect(() => {
    if (!show) {
      setMobileOpen(false);
    }
  }, [show]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md p-4 md:p-6 text-white transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl md:text-4xl font-bold">PowerFit Gym</span>
          <Image src="/Logo.png" alt="PowerFit Gym" width={44} height={44} />
        </Link>

        <div className="hidden md:flex items-center gap-10 text-xl font-medium">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden text-3xl font-bold px-2"
        >
          ...
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden mt-4 rounded-xl border border-white/20 bg-black/80 p-4">
          <div className="flex flex-col items-end gap-4 text-lg font-medium">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}