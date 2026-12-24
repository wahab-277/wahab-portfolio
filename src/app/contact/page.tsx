import { Mail, ArrowUpRight, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-xs uppercase tracking-widest text-violet-300">Get in Touch</p>
      <h1 className="mt-1 text-4xl font-bold text-white">Contact</h1>
      <p className="mt-3 max-w-xl text-sm text-zinc-300">
        Open for AI engineering roles, RAG/ML prototypes, and freelance builds.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <a
          href={`mailto:${PROFILE.email}`}
          className="rounded-2xl border border-white/10 bg-[#110d1d] p-6 transition hover:border-violet-400/50"
        >
          <Mail className="h-5 w-5 text-violet-300" />
          <h2 className="mt-4 text-lg font-semibold text-white">Email</h2>
          <p className="mt-1 text-sm text-zinc-400">{PROFILE.email}</p>
        </a>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-white/10 bg-[#110d1d] p-6 transition hover:border-violet-400/50"
        >
          <ArrowUpRight className="h-5 w-5 text-violet-300" />
          <h2 className="mt-4 text-lg font-semibold text-white">GitHub</h2>
          <p className="mt-1 text-sm text-zinc-400">@wahab-277</p>
        </a>
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#110d1d] px-6 py-4 text-sm text-zinc-300">
        <MapPin className="h-4 w-4 text-violet-300" />
        <span>{PROFILE.location}</span>
      </div>
    </div>
  );
}