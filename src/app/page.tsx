"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Cpu, Layers, Sparkles, Wrench } from "lucide-react";
import MarqueeStrip from "@/components/MarqueeStrip";
import FaqAccordion from "@/components/FaqAccordion";
import ProfileTiltCard from "@/components/ProfileTiltCard";
import {
  AWARDS,
  BLOG_POSTS,
  EXPERIENCE,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  SERVICES,
  SKILL_BARS,
  SKILL_PILLS,
  TESTIMONIALS,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <div id="top" className="hero-glow">
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-12 md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6 md:col-span-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs text-violet-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Available for AI &amp; freelance builds
          </span>

          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl">
            {PROFILE.headlineTop}{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">
              {PROFILE.headlineAccent}
            </span>
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {PROFILE.subtext}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-full bg-violet-500 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-400"
            >
              View Projects <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-violet-400"
            >
              GitHub Repo
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
            {PROFILE.stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-white">{s.value}</p>
                <p className="text-xs text-zinc-400">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Yeh hai woh right column jahan aapki photo aa rahi hai */}
        <div className="md:col-span-5">
          <ProfileTiltCard
            src="/images/ccc.jpeg"
            alt={PROFILE.name}
            badge="AI Engineer • Karachi"
            caption="RAG • ML Pipelines • FTE Copilots"
          />
        </div>
      </section>

      <MarqueeStrip />

      {/* Selected Projects */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-violet-300">Selected Work</p>
            <h2 className="mt-1 text-3xl font-bold text-white">Projects</h2>
          </div>
          <Link href="/projects" className="text-xs text-violet-300 hover:underline">
            All projects →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-white/10 bg-[#110d1d] p-6 transition hover:border-violet-400/50"
            >
              <span className="rounded-full bg-violet-500/15 px-3 py-1 text-[11px] text-violet-200">
                {p.tag}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{p.desc}</p>
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-violet-300 hover:text-white"
              >
                Inspect on GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* About + Skills */}
      <section id="about" className="border-t border-white/10 bg-[#0b0813] py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-12">
          <div className="rounded-3xl border border-white/10 bg-[#110d1d] p-7 md:col-span-5">
            <p className="text-xs uppercase tracking-widest text-violet-300">About Me</p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              Engineering that ships, not just demos.
            </h2>
            <p className="mt-4 text-sm text-zinc-300">
              Based in {PROFILE.location}, I combine CS fundamentals with practical AI workflows
              and honest scope notes.
            </p>
          </div>

          <div className="space-y-6 md:col-span-7">
            <div className="flex flex-wrap gap-2">
              {SKILL_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-white/10 bg-[#110d1d] px-3 py-1 text-xs text-zinc-200"
                >
                  {pill}
                </span>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {SKILL_BARS.map((bar) => (
                <div key={bar.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-200">{bar.name}</span>
                    <span className="text-violet-300">{bar.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10">
                    <div
                      className="h-1.5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs uppercase tracking-widest text-violet-300">Career</p>
        <h2 className="mt-1 text-3xl font-bold text-white">Experience Timeline</h2>
        <div className="mt-8 space-y-4 border-l border-violet-500/40 pl-6">
          {EXPERIENCE.map((item) => (
            <div key={item.role} className="rounded-2xl border border-white/10 bg-[#110d1d] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-white">{item.role}</h3>
                <span className="rounded-full bg-violet-500/15 px-3 py-0.5 text-xs text-violet-200">
                  {item.period}
                </span>
              </div>
              <p className="text-xs text-violet-300">{item.org}</p>
              <p className="mt-2 text-sm text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services + Process */}
      <section id="services" className="border-t border-white/10 bg-[#0b0813] py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-violet-300">What I Offer</p>
            <h2 className="mt-1 text-3xl font-bold text-white">Services</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((s, idx) => {
                const Icon = [Sparkles, Cpu, Wrench, Layers][idx % 4];
                return (
                  <div key={s.title} className="rounded-2xl border border-white/10 bg-[#110d1d] p-5">
                    <Icon className="h-5 w-5 text-violet-300" />
                    <h3 className="mt-4 font-semibold text-white">{s.title}</h3>
                    <p className="mt-2 text-xs text-zinc-400">{s.desc}</p>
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
        </div>
      </section>

      {/* Testimonials + Awards + Blog */}
      <section className="mx-auto max-w-6xl space-y-16 px-6 py-20">
        <div>
          <h2 className="text-2xl font-bold text-white">Feedback</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.author} className="rounded-2xl border border-white/10 bg-[#110d1d] p-5">
                <p className="text-sm text-zinc-200">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-4 text-xs font-semibold text-white">{t.author}</p>
                <p className="text-xs text-zinc-400">{t.meta}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">Milestones</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AWARDS.map((a) => (
              <div key={a.title} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#110d1d] p-4">
                <Award className="h-5 w-5 text-violet-300" />
                <div>
                  <p className="text-sm font-semibold text-white">{a.title}</p>
                  <p className="text-xs text-zinc-400">{a.org} • {a.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">From the Notes</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {BLOG_POSTS.map((b) => (
              <div key={b.title} className="rounded-2xl border border-white/10 bg-[#110d1d] p-5">
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-zinc-200">
                  {b.tag}
                </span>
                <h3 className="mt-3 font-semibold text-white">{b.title}</h3>
                <p className="mt-2 text-xs text-zinc-400">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + Bottom CTA */}
      <section id="faq" className="mx-auto max-w-4xl px-6 pb-20">
        <h2 className="mb-6 text-2xl font-bold text-white">FAQ</h2>
        <FaqAccordion />

        <div className="mt-14 rounded-3xl border border-violet-500/30 bg-gradient-to-b from-violet-950/60 to-[#110d1d] px-6 py-12 text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to build something{" "}
            <span className="text-violet-300">practical?</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-zinc-300">
            Open for AI engineering roles, RAG/ML prototypes, and freelance builds.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="rounded-full bg-violet-500 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-400"
            >
              Email Me
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-white hover:border-violet-400"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}