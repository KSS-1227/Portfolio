"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Copy,
  Check,
  Mail,
  Github,
  Linkedin,
  FileText,
  Download,
  X,
} from "lucide-react";

const RESUME_PROJECTS = [
  {
    title: "Agent Safety MCP",
    status: "In Progress",
    stack: "TypeScript, Node.js, PostgreSQL, pgvector, Supabase",
    bullets: [
      "Built a TypeScript MCP server exposing 27 tools for AI agents with an exactly-once action protocol using PostgreSQL.",
      "Designed a database with 13 tables and 18 SQL migrations enforcing unique idempotency keys and CHECK constraints.",
      "Implemented Supabase JWT authentication, per-tool authorization, conflict detection, and 588 passing offline tests.",
    ],
  },
  {
    title: "TradeMind – AI Co-Pilot for Indian Retail Investors",
    status: "StoxraHack 2026 Top 14",
    stack: "Python, FastAPI, React, Supabase, Twilio",
    bullets: [
      "Developed a React frontend and FastAPI backend with Supabase auth and a three-agent pipeline (Research, Signal, Explainer) for NSE trading signals.",
      "Trained Random Forest, XGBoost, and LSTM models with FinBERT sentiment analysis backtested on 5 years of market data.",
      "Built a natural-language stock screener, Portfolio Doctor, and Twilio WhatsApp alerts.",
    ],
  },
  {
    title: "LLM Research Assistant",
    status: "Deployed",
    stack: "Python, FastAPI, LangChain, Supabase, Docker",
    bullets: [
      "Built a document-grounded research assistant using hybrid BM25 and FAISS retrieval with citation verification (75% non-hallucinated answers).",
      "Implemented three-tier query routing (answer, scope-check, decline) and Supabase JWT + row-level security.",
      "Integrated pytest tests into GitHub Actions CI/CD and deployed with Docker.",
    ],
  },
  {
    title: "Multimodal GraphRAG Platform",
    status: "In Progress – Team Project",
    stack: "Python, FastAPI, AWS, Bedrock, Gemini",
    bullets: [
      "Developing multimodal ingestion for PDF, DOCX, XLSX, and image files, extracting entities and relationships using Gemini and AWS Bedrock.",
      "Integrated AWS S3, DynamoDB, and OpenSearch with Supabase authentication and chunked subgraph merging.",
    ],
  },
];

export default function EditorialContact() {
  const [copied, setCopied] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const email = "sherigarakarthik17@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-32 px-6 sm:px-12 md:px-16 lg:px-24 bg-transparent z-10"
    >
      <div className="max-w-5xl mx-auto">
        {/* Subtle pill */}
        <div className="editorial-pill mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
          <span>07 // Inquiries &amp; Synthesis</span>
        </div>

        {/* Monumental Headline */}
        <h2 className="hero-title-editorial text-gradient-warm leading-[0.95] mb-12">
          LET&apos;S BUILD
          <br />
          <span className="font-serif italic font-normal text-[#D6C7B2]">
            SOMETHING
          </span>
          <br />
          MEANINGFUL.
        </h2>

        <p className="max-w-xl text-lg sm:text-xl font-light text-[#8E8D8A] leading-relaxed mb-16">
          Whether designing multi-agent AI architectures, production RAG systems, or pioneering high-performance software experiences — let&apos;s build what matters next.
        </p>

        {/* Tactile Contact Anchors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {/* Email Copy Card */}
          <button
            type="button"
            onClick={handleCopyEmail}
            className="p-6 rounded-3xl glass-editorial text-left transition-all duration-300 hover:border-[#C87D55]/30 group relative"
          >
            <div className="flex items-center justify-between text-[#8E8D8A] mb-6">
              <Mail className="h-5 w-5 text-[#C87D55]" />
              {copied ? (
                <span className="text-[10px] font-mono text-[#7D9D8B] flex items-center gap-1">
                  <Check className="h-3 w-3" /> COPIED
                </span>
              ) : (
                <span className="text-[10px] font-mono text-[#8E8D8A] flex items-center gap-1 group-hover:text-[#E8E6DF]">
                  <Copy className="h-3 w-3" /> COPY
                </span>
              )}
            </div>
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-wider block">
              Gmail
            </span>
            <span className="font-serif text-base sm:text-lg text-[#E8E6DF] block mt-1 truncate">
              {email}
            </span>
          </button>

          {/* LinkedIn Card */}
          <a
            href="https://www.linkedin.com/in/karthik-sherigara-406449453"
            target="_blank"
            rel="noreferrer"
            className="p-6 rounded-3xl glass-editorial text-left transition-all duration-300 hover:border-[#D6C7B2]/30 group"
          >
            <div className="flex items-center justify-between text-[#8E8D8A] mb-6">
              <Linkedin className="h-5 w-5 text-[#D6C7B2]" />
              <ArrowUpRight className="h-4 w-4 text-[#8E8D8A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-wider block">
              Network &amp; Background
            </span>
            <span className="font-serif text-lg text-[#E8E6DF] block mt-1">
              LinkedIn
            </span>
          </a>

          {/* GitHub Card */}
          <a
            href="https://github.com/KSS-1227"
            target="_blank"
            rel="noreferrer"
            className="p-6 rounded-3xl glass-editorial text-left transition-all duration-300 hover:border-[#7D9D8B]/30 group"
          >
            <div className="flex items-center justify-between text-[#8E8D8A] mb-6">
              <Github className="h-5 w-5 text-[#7D9D8B]" />
              <ArrowUpRight className="h-4 w-4 text-[#8E8D8A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-wider block">
              Open Source Code
            </span>
            <span className="font-serif text-lg text-[#E8E6DF] block mt-1">
              KSS-1227
            </span>
          </a>

          {/* Resume Card (Opens Interactive Resume Viewer + PDF Download) */}
          <button
            type="button"
            onClick={() => setIsResumeOpen(true)}
            className="p-6 rounded-3xl glass-editorial text-left transition-all duration-300 hover:border-[#E8E6DF]/30 group"
          >
            <div className="flex items-center justify-between text-[#8E8D8A] mb-6">
              <FileText className="h-5 w-5 text-[#E8E6DF]" />
              <ArrowUpRight className="h-4 w-4 text-[#8E8D8A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-wider block">
              Curriculum Vitae
            </span>
            <span className="font-serif text-lg text-[#E8E6DF] block mt-1">
              View &amp; Download Resume
            </span>
          </button>
        </div>

        {/* Location & Timezone Bar */}
        <div className="border-t border-[#E8E6DF]/10 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[#8E8D8A]">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#7D9D8B] animate-ping" />
            <span>NAVI MUMBAI, INDIA // REMOTE GLOBALLY</span>
          </div>
          <span>TIMEZONE: IST (UTC+5:30)</span>
        </div>
      </div>

      {/* Interactive Resume Preview Modal */}
      {isResumeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-md"
          onClick={() => setIsResumeOpen(false)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E8E6DF]/15 bg-[#161618] p-6 sm:p-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E6DF]/10 pb-5 mb-6">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F5F7]">
                  Karthik Sherigara
                </h3>
                <p className="font-mono text-xs text-[#8E8D8A] mt-1">
                  Navi Mumbai, Maharashtra • +91 9326229733 • {email}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href="/resume.pdf"
                  download="Karthik_Sherigara_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8E6DF] px-4 py-2 font-mono text-xs font-semibold text-[#0F0F10] hover:bg-[#F5F5F7] transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsResumeOpen(false)}
                  aria-label="Close resume preview"
                  className="rounded-full border border-[#E8E6DF]/15 bg-[#0F0F10] p-2 text-[#8E8D8A] hover:text-[#F5F5F7]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Resume Content */}
            <div className="space-y-6 text-sm text-[#E8E6DF]/90">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C87D55] mb-2">
                  Professional Summary
                </h4>
                <p className="font-light leading-relaxed text-[#D6C7B2]">
                  Computer Engineering student with hands-on project experience building and deploying Python and TypeScript applications, AI agents, and backend systems. Experienced in shipping working projects, using AI coding tools daily, and debugging deployment, API, and retrieval failures.
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C87D55] mb-2">
                  Education
                </h4>
                <p className="text-[#F5F5F7] font-medium">
                  B.Tech in Computer Engineering — Pillai HOC College of Engineering and Technology, University of Mumbai
                </p>
                <p className="font-mono text-xs text-[#8E8D8A] mt-0.5">
                  Expected May 2027
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C87D55] mb-2">
                  Technical Skills
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs text-[#D6C7B2]">
                  <div className="rounded-xl bg-[#0F0F10] border border-[#E8E6DF]/08 p-3">
                    <span className="text-[#8E8D8A] block mb-1">Languages</span>
                    Python, TypeScript, JavaScript, SQL, HTML, CSS, Java (100+ LeetCode)
                  </div>
                  <div className="rounded-xl bg-[#0F0F10] border border-[#E8E6DF]/08 p-3">
                    <span className="text-[#8E8D8A] block mb-1">Backend &amp; DBs</span>
                    FastAPI, Node.js, REST APIs, JWT, PostgreSQL, Supabase, pgvector, DynamoDB
                  </div>
                  <div className="rounded-xl bg-[#0F0F10] border border-[#E8E6DF]/08 p-3">
                    <span className="text-[#8E8D8A] block mb-1">Cloud &amp; DevOps</span>
                    AWS (S3, DynamoDB, EC2), Docker, GitHub Actions CI/CD, Render, Git
                  </div>
                  <div className="rounded-xl bg-[#0F0F10] border border-[#E8E6DF]/08 p-3">
                    <span className="text-[#8E8D8A] block mb-1">AI &amp; Testing</span>
                    OpenAI, Gemini, LangChain, RAG, MCP Server, pytest, TypeScript Suites
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C87D55] mb-3">
                  Projects
                </h4>
                <div className="space-y-4">
                  {RESUME_PROJECTS.map((proj) => (
                    <div
                      key={proj.title}
                      className="rounded-2xl bg-[#0F0F10] border border-[#E8E6DF]/08 p-4 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-serif text-base text-[#F5F5F7]">
                          {proj.title}
                        </span>
                        <span className="font-mono text-[10px] text-[#7D9D8B] px-2.5 py-0.5 rounded-full bg-[#161618] border border-[#E8E6DF]/08">
                          {proj.status}
                        </span>
                      </div>
                      <p className="font-mono text-[11px] text-[#C87D55]">
                        {proj.stack}
                      </p>
                      <ul className="list-disc pl-4 space-y-1 text-xs font-light text-[#8E8D8A]">
                        {proj.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
