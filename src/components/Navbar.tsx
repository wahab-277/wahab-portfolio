"use client";

import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

const navItems = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/#services" },
  { label: "Experience", href: "/#experience" },
  { label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07050c]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-bold tracking-[0.22em] text-white">
          {PROFILE.brand}
        </Link>

        <nav className="hidden items-center gap-6 text-xs text-zinc-300 md:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="transition hover:text-violet-300">
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={`mailto:${PROFILE.email}`}
          className="rounded-full bg-violet-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-400"
        >
          Let&apos;s Talk
        </a>
      </div>
    </header>
  );
}