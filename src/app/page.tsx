export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Navbar */}
      <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-bold tracking-tight text-white">
            Wahab<span className="text-cyan-400">.ai</span>
          </a>
          <nav className="flex gap-6 text-sm text-slate-300">
            <a href="#project" className="hover:text-cyan-400">Projects</a>
            <a href="#services" className="hover:text-cyan-400">Services</a>
            <a href="#skills" className="hover:text-cyan-400">Skills</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <p className="mb-3 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
          Karachi, Pakistan • Open for AI Engineering & Freelance Projects
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          S.M. Abdul Wahab Un Nabi
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-300">
          AI Engineer &amp; Forward Deployed Builder (BSCS, Sindh Madressatul Islam University).
          I build practical AI applications, RAG copilots, data pipelines, and ROI-focused automation tools.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#project"
            className="rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
          >
            View Featured Project
          </a>
          <a
            href="https://github.com/wahab-277"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-cyan-400 hover:text-cyan-300"
          >
            GitHub Profile
          </a>
        </div>
      </section>

      {/* Featured Project */}
      <section id="project" className="border-t border-slate-800 bg-slate-900/40">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-2xl font-bold text-white">Featured Project</h2>
          <p className="mt-2 text-sm text-slate-400">End-to-end capstone deployed on Streamlit Cloud.</p>

          <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  AI Fleet Maintenance &amp; FTE Copilot
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-slate-300">
                  A 4-tab operations dashboard combining data cleaning, ML repair-cost prediction,
                  computer vision inspection, RAG manual Q&amp;A, and an FTE savings calculator.
                </p>
              </div>
              <a
                href="https://github.com/wahab-277/ai-fleet-fte-copilot"
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-cyan-500/40 px-4 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/10"
              >
                GitHub Repo →
              </a>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                <p className="text-xs text-slate-400">ML Model Accuracy</p>
                <p className="mt-1 text-lg font-bold text-cyan-300">R² 0.91 • MAE 284 PKR</p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                <p className="text-xs text-slate-400">Core Modules</p>
                <p className="mt-1 text-sm font-semibold text-slate-100">ML • CV • RAG • FTE ROI</p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                <p className="text-xs text-slate-400">Stack</p>
                <p className="mt-1 text-sm font-semibold text-slate-100">Python, Scikit-learn, Streamlit</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Freelancing Services */}
      <section id="services" className="border-t border-slate-800">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-2xl font-bold text-white">Freelance Services</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "AI & RAG Assistants",
                desc: "Custom Q&A copilots grounded in your PDFs, manuals, or business SOPs.",
              },
              {
                title: "Data Pipelines & Dashboards",
                desc: "Cleaning messy CSV/Excel data into automated Python pipelines and Streamlit dashboards.",
              },
              {
                title: "FTE & Workflow Audits",
                desc: "Measuring manual hours saved and turning repetitive tasks into practical AI tools.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-800 bg-slate-900/60 p-5"
              >
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="border-t border-slate-800 bg-slate-900/40">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-2xl font-bold text-white">Technical Stack</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              "Python",
              "NumPy",
              "Pandas",
              "Matplotlib",
              "Scikit-learn",
              "Computer Vision (MobileNetV2)",
              "RAG & LLM APIs",
              "Streamlit",
              "Next.js",
              "Tailwind CSS",
              "Git & GitHub",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-slate-800">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-2xl font-bold text-white">Let&apos;s Work Together</h2>
          <p className="mt-2 text-sm text-slate-400">
            Reach out for AI freelance projects, collaborations, or entry-level AI Engineer roles.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <a
              href="mailto:abdulwahab.idc@gmail.com"
              className="rounded-lg bg-cyan-500 px-5 py-2.5 font-semibold text-slate-950 hover:bg-cyan-400"
            >
              Email Me
            </a>
            <a
              href="https://github.com/wahab-277"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-700 px-5 py-2.5 font-semibold text-slate-200 hover:border-cyan-400"
            >
              GitHub: @wahab-277
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} S.M. Abdul Wahab Un Nabi • Built with Next.js &amp; Tailwind CSS
      </footer>
    </main>
  );
}