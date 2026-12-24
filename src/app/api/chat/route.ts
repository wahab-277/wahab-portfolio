import { NextResponse } from "next/server";
import { PROFILE, PROJECTS, SERVICES } from "@/data/portfolio";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = String(body?.message ?? "").trim();
    if (!message) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const contextSummary = [
      `Name: ${PROFILE.name} (${PROFILE.role}, ${PROFILE.location})`,
      `Projects: ${PROJECTS.map((p) => `${p.title} - ${p.desc}`).join(" | ")}`,
      `Services: ${SERVICES.map((s) => `${s.title} - ${s.desc}`).join(" | ")}`,
      `GitHub: ${PROFILE.github}, Email: ${PROFILE.email}`,
    ].join("\n");

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (apiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Answer concisely as a portfolio assistant using only this context. If outside context, say you can connect them via email.\n\n${contextSummary}\n\nQuestion: ${message}`,
                  },
                ],
              },
            ],
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const reply =
          data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
          "Could not generate a response right now.";
        return NextResponse.json({ reply, mode: "gemini" });
      }
    }

    return NextResponse.json({
      reply: `${PROFILE.name} builds RAG copilots, ML/CV pipelines, and Streamlit/Next.js apps. Featured work: AI Fleet Maintenance & FTE Copilot. Email ${PROFILE.email} for freelance scope.`,
      mode: "fallback",
    });
  } catch {
    return NextResponse.json({ error: "Chat request failed." }, { status: 500 });
  }
}