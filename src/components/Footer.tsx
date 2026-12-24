import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import AiChatWidget from "@/components/AiChatWidget";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07050c] py-10 text-xs text-zinc-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div>
          <p className="font-semibold tracking-[0.2em] text-white">{PROFILE.brand}</p>
          <p className="mt-1">{PROFILE.role} • {PROFILE.location}</p>
        </div>
        <div className="flex gap-5">
          <Link href="/projects" className="hover:text-white">Projects</Link>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-white">
            GitHub
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-white">Email</a>
        </div>
      </div>
      <AiChatWidget />
    </footer>

  );
}