"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sound } from "@/lib/sound";
import { PERSONAL_INFO } from "@/lib/data";
import {
  Mail,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  Terminal,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

export default function CinematicContact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Massive typography lines slide upward
      gsap.fromTo(
        ".contact-headline-line",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        }
      );

      // Buttons stagger in
      gsap.fromTo(
        ".contact-btn",
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 65%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.socials.email);
    setCopied(true);
    sound.playClick();
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playPulse();
    setIsSent(true);
    const mailto = `mailto:${PERSONAL_INFO.socials.email}?subject=Collaboration%20Inquiry%20from%20${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message + "\n\nFrom: " + formData.email)}`;
    window.location.href = mailto;
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative w-full py-32 px-6 sm:px-12 md:px-16 lg:px-24 bg-background"
    >
      {/* Header Tag */}
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent mb-6">
        <span className="h-1.5 w-8 bg-accent" />
        <span>SECTION 07 // TRANSMISSION CONSOLE</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Massive Statement & Interactive Buttons */}
        <div className="lg:col-span-7 space-y-8">
          <h2
            ref={headlineRef}
            className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white leading-[0.95]"
          >
            <span className="contact-headline-line block text-white">
              LET'S BUILD
            </span>
            <span className="contact-headline-line block text-gradient-cyan">
              SOMETHING
            </span>
            <span className="contact-headline-line block text-white">
              INTERESTING.
            </span>
          </h2>

          <p className="text-base sm:text-xl font-light leading-relaxed text-textMuted max-w-xl">
            Whether you are architecting a novel AI system, assembling a high-caliber founding engineering team, or exploring research collaborations — my transmission line is open.
          </p>

          {/* Social Channels Row */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            {/* Direct Email Action */}
            <div className="contact-btn flex items-center gap-2 rounded-2xl border border-white/10 bg-surface/80 p-2 backdrop-blur-xl">
              <a
                href={`mailto:${PERSONAL_INFO.socials.email}`}
                onClick={() => sound.playClick()}
                className="flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-mono text-xs sm:text-sm font-bold text-background transition-all hover:shadow-glow-cyan"
                data-cursor="EMAIL"
              >
                <Mail className="h-4 w-4" />
                <span>Send Direct Email</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-surfaceLight text-textMuted transition-all hover:border-accent hover:text-white"
                title="Copy email address"
                data-cursor="COPY"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* LinkedIn Button */}
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playClick()}
              className="contact-btn flex items-center gap-2.5 rounded-2xl border border-white/10 bg-surface/80 px-6 py-4 font-mono text-xs sm:text-sm font-semibold text-textMain backdrop-blur-xl transition-all hover:border-accent hover:text-accent hover:shadow-glow-subtle"
              data-cursor="LINKEDIN"
            >
              <Linkedin className="h-4 w-4 text-accent" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-textMuted" />
            </a>

            {/* GitHub Button */}
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playClick()}
              className="contact-btn flex items-center gap-2.5 rounded-2xl border border-white/10 bg-surface/80 px-6 py-4 font-mono text-xs sm:text-sm font-semibold text-textMain backdrop-blur-xl transition-all hover:border-white/30 hover:text-white"
              data-cursor="GITHUB"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-textMuted" />
            </a>
          </div>

          {copied && (
            <div className="font-mono text-xs text-emerald-400 animate-in fade-in">
              ✓ Email address ({PERSONAL_INFO.socials.email}) copied to system clipboard.
            </div>
          )}
        </div>

        {/* Right Column: Direct Transmission Terminal Console */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-white/10 bg-surface/85 p-8 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-accent">
                <Terminal className="h-4 w-4" />
                <span>DIRECT DISPATCH CONSOLE</span>
              </div>
              <span className="font-mono text-[10px] text-textMuted">STATUS: ONLINE</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-xs text-textMuted mb-1.5">
                  YOUR NAME / AFFILIATION
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Connor // AI Research Lead"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 font-mono text-xs sm:text-sm text-textMain outline-none transition-all focus:border-accent focus:bg-background"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-textMuted mb-1.5">
                  COMMUNICATION ADDRESS (EMAIL)
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@organization.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 font-mono text-xs sm:text-sm text-textMain outline-none transition-all focus:border-accent focus:bg-background"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-textMuted mb-1.5">
                  TRANSMISSION PAYLOAD (MESSAGE)
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about the system, product, or role you have in mind..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-white/10 bg-background/70 px-4 py-3 font-mono text-xs sm:text-sm text-textMain outline-none transition-all focus:border-accent focus:bg-background"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-accent py-3.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-background transition-all hover:shadow-glow-cyan hover:scale-[1.01]"
                data-cursor="DISPATCH"
              >
                <Send className="h-4 w-4" />
                <span>Dispatch Transmission</span>
              </button>

              {isSent && (
                <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3 text-center font-mono text-xs text-emerald-400">
                  Ready to send via your email client.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

