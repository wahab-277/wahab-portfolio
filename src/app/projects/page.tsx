import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs uppercase tracking-widest text-violet-300">Archive</p>
      <h1 className="mt-1 text-4xl font-bold text-white">All Projects</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {PROJECTS.map((p) => (
          <div key={p.title} className="rounded-2xl border border-white/10 bg-[#110d1d] p-6">
            <span className="rounded-full bg-violet-500/15 px-3 py-1 text-[11px] text-violet-200">
              {p.tag}
            </span>
            <h2 className="mt-4 text-xl font-semibold text-white">{p.title}</h2>
            <p className="mt-2 text-sm text-zinc-400">{p.desc}</p>
            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-violet-300 hover:text-white"
            >
              Open Repo <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}