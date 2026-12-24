import { Cpu, Layers, Sparkles, Wrench } from "lucide-react";
import { PROCESS_STEPS, PROFILE, SERVICES } from "@/data/portfolio";

export default function ServicesPage() {
  const icons = [Sparkles, Cpu, Wrench, Layers];

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-6 py-16">
      <div>
        <p className="text-xs uppercase tracking-widest text-violet-300">What I Offer</p>
        <h1 className="mt-1 text-4xl font-bold text-white">Services</h1>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={s.title}
                className="rounded-2xl border border-white/10 bg-[#110d1d] p-6 transition hover:border-violet-400/50"
              >
                <Icon className="h-5 w-5 text-violet-300" />
                <h2 className="mt-4 text-lg font-semibold text-white">{s.title}</h2>
                <p className="mt-2 text-sm text-zinc-400">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-violet-300">How I Work</p>
        <h2 className="mt-1 text-2xl font-bold text-white">Delivery Process</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-5">
          {PROCESS_STEPS.map((p) => (
            <div key={p.step} className="rounded-2xl border border-white/10 bg-[#110d1d] p-4">
              <p className="text-xs font-bold text-violet-400">{p.step}</p>
              <h3 className="mt-2 text-sm font-semibold text-white">{p.title}</h3>
              <p className="mt-1 text-xs text-zinc-400">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-violet-500/30 bg-gradient-to-b from-violet-950/60 to-[#110d1d] px-6 py-10 text-center">
        <h2 className="text-2xl font-bold text-white">Have a project in mind?</h2>
        <a
          href={`mailto:${PROFILE.email}`}
          className="mt-5 inline-block rounded-full bg-violet-500 px-6 py-2.5 text-xs font-semibold text-white hover:bg-violet-400"
        >
          Email Me
        </a>
      </div>
    </div>
  );
}