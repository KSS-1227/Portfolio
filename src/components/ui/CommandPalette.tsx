"use client";

import { useEffect, useState } from "react";
import { sound } from "@/lib/sound";
import { PERSONAL_INFO, PROJECTS } from "@/lib/data";
import {
  Terminal,
  Search,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Copy,
  Check,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        sound.playPulse();
        if (isOpen) onClose();
      } else if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.socials.email);
    setCopied(true);
    sound.playClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredProjects = PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20 sm:pt-28">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-md animate-in fade-in"
        onClick={onClose}
      />

      {/* Palette Container */}
      <div className="relative w-full max-w-2xl rounded-3xl glass-editorial p-6 shadow-2xl animate-in zoom-in-95 duration-200 border border-[#E8E6DF]/15">
        {/* Header Search Input */}
        <div className="flex items-center gap-3 border-b border-[#E8E6DF]/10 pb-4">
          <Search className="h-4 w-4 text-[#C87D55]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search systems, architecture, projects, or contact..."
            className="w-full bg-transparent font-mono text-sm text-[#F5F5F7] placeholder-[#8E8D8A] focus:outline-none"
            autoFocus
          />
          <kbd className="hidden sm:inline rounded bg-[#1D1D20] px-2 py-0.5 font-mono text-[10px] text-[#8E8D8A] border border-[#E8E6DF]/10">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto py-4 space-y-4">
          {/* Quick Jump Links */}
          <div>
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-wider block mb-2">
              Navigation
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { label: "TradeMind", href: "#trademind" },
                { label: "GraphRAG", href: "#graphrag" },
                { label: "MCP Protocol", href: "#mcp" },
                { label: "Skills Galaxy", href: "#skills" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    sound.playClick();
                    onClose();
                  }}
                  className="p-2.5 rounded-xl bg-[#0F0F10] border border-[#E8E6DF]/06 hover:border-[#C87D55]/40 text-xs font-mono text-[#D6C7B2] hover:text-[#F5F5F7] transition-all"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Filtered Projects */}
          <div>
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-wider block mb-2">
              Architectures & Systems ({filteredProjects.length})
            </span>
            <div className="space-y-1.5">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => {
                    sound.playClick();
                    onSelectProject(project.id);
                    onClose();
                  }}
                  className="p-3 rounded-xl bg-[#0F0F10]/60 border border-[#E8E6DF]/05 hover:bg-[#1D1D20] hover:border-[#E8E6DF]/15 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div>
                    <h5 className="text-xs font-serif font-medium text-[#F5F5F7] group-hover:text-[#C87D55] transition-colors">
                      {project.title}
                    </h5>
                    <p className="text-[11px] text-[#8E8D8A] line-clamp-1 mt-0.5 font-light">
                      {project.description}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-[#8E8D8A] group-hover:text-[#E8E6DF] transition-colors shrink-0 ml-4">
                    Inspect →
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="pt-2 border-t border-[#E8E6DF]/08 flex flex-wrap gap-2 text-xs font-mono">
            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161618] border border-[#E8E6DF]/08 hover:border-[#C87D55] text-[#D6C7B2] transition-colors"
            >
              {copied ? <Check className="h-3 w-3 text-[#7D9D8B]" /> : <Copy className="h-3 w-3" />}
              <span>Copy Email</span>
            </button>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161618] border border-[#E8E6DF]/08 hover:border-[#E8E6DF]/30 text-[#D6C7B2] transition-colors"
            >
              <Github className="h-3 w-3" />
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161618] border border-[#E8E6DF]/08 hover:border-[#E8E6DF]/30 text-[#D6C7B2] transition-colors"
            >
              <Linkedin className="h-3 w-3" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
