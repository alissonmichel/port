import { useState } from "react";
import { ArrowLeft, Check, Copy, ExternalLink, Github, GraduationCap, Linkedin, Mail } from "lucide-react";
import { SiKaggle } from "react-icons/si";
import { assetUrl, Language, PROFILE, TOOLS_STACK, UI_COPY } from "@/data/portfolioData";

interface AboutViewProps {
  language: Language;
  onBack: () => void;
}

const AVATAR_MODES = [
  { id: "base", label: { pt: "Base", en: "Base" }, src: "images/ali0.png" },
  { id: "auto", label: { pt: "Automação", en: "Automation" }, src: "images/ali1.png" },
  { id: "data", label: { pt: "Dados", en: "Data" }, src: "images/ali2.png" },
] as const;

export function AboutView({ language, onBack }: AboutViewProps) {
  const [copied, setCopied] = useState(false);
  const [avatarMode, setAvatarMode] = useState<"base" | "auto" | "data">("base");

  const activeAvatar = AVATAR_MODES.find((m) => m.id === avatarMode) ?? AVATAR_MODES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const getSocialIcon = (id: string) => {
    if (id === "linkedin") return <Linkedin className="w-4 h-4 text-[var(--accent-color)]" />;
    if (id === "github") return <Github className="w-4 h-4 text-[var(--accent-color)]" />;
    return <SiKaggle className="w-4 h-4 text-[var(--accent-color)]" />;
  };

  return (
    <section className="min-h-[100dvh] pt-24 pb-16 px-4 sm:px-6 max-w-6xl mx-auto panel-enter">
      {/* Top Back Pill */}
      <div className="mb-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 font-pixel text-[10px] px-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] transition-colors"
          style={{ boxShadow: "var(--pill-shadow)" }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{UI_COPY.nav.backToOrbit[language]}</span>
        </button>
      </div>

      {/* 12-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar */}
        <aside className="lg:col-span-5 space-y-6">
          {/* Profile Card */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-[var(--pill-shadow)]">
            <div className="rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] pt-3 px-4 overflow-hidden flex flex-col items-center">
              {/* Avatar Skin Switcher */}
              <div className="flex flex-wrap items-center justify-center gap-1 rounded-full bg-[var(--bg-surface)]/95 border border-[var(--border-subtle)] p-1 backdrop-blur-sm mb-2">
                {AVATAR_MODES.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setAvatarMode(mode.id)}
                    className={`font-pixel text-[9px] px-2.5 py-1 rounded-full transition-colors touch-manipulation ${
                      avatarMode === mode.id
                        ? "bg-[var(--accent-color)] text-[var(--accent-contrast)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {mode.label[language]}
                  </button>
                ))}
              </div>
              <img
                src={assetUrl(activeAvatar.src)}
                alt={PROFILE.displayName}
                className="w-44 h-56 sm:w-48 sm:h-64 object-contain object-bottom pixelated"
              />
            </div>

            <div className="mt-5">
              <span className="inline-block font-pixel text-[9px] px-2.5 py-1 rounded bg-[var(--accent-soft)] text-[var(--accent-color)]">
                {UI_COPY.about.badge[language]}
              </span>
              <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] mt-3">
                {PROFILE.displayName}
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                {UI_COPY.about.roleSubtitle[language]}
              </p>
            </div>
          </div>

          {/* Direct Contact Card */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--pill-shadow)] space-y-4">
            <h3 className="font-pixel text-[10px] text-[var(--text-muted)]">
              {UI_COPY.about.directContact[language]}
            </h3>

            {/* Email Copy Row */}
            <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)]">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-[var(--accent-color)] shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)] truncate">
                  {PROFILE.email}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="font-pixel text-[9px] px-3 py-1.5 rounded-full shrink-0 transition-all"
                style={{
                  backgroundColor: "var(--accent-color)",
                  color: "var(--accent-contrast)",
                }}
              >
                <span className="inline-flex items-center gap-1">
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? UI_COPY.nav.copied[language] : UI_COPY.about.copyBtn[language]}
                </span>
              </button>
            </div>

            {/* Social Links */}
            <div className="space-y-2">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--bg-surface-alt)]/60 hover:bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] hover:border-[var(--accent-color)] transition-colors group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {getSocialIcon(social.id)}
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold text-[var(--text-primary)]">
                        {social.label}
                      </span>
                      <span className="block text-xs text-[var(--text-muted)] truncate">
                        {social.value}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-color)] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Main Content */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <span className="font-pixel text-[10px] text-[var(--accent-color)] block">
              {UI_COPY.about.eyebrow[language]}
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-[var(--text-primary)]">
              {UI_COPY.about.headline[language]}
            </h1>
            <div className="space-y-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
              {UI_COPY.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p[language]}</p>
              ))}
            </div>
          </div>

          {/* 2-Column Competency Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {UI_COPY.about.competencies.map((col, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3"
              >
                <h2 className="font-pixel text-[10px] text-[var(--accent-color)]">
                  {col.eyebrow[language]}
                </h2>
                <ul className="space-y-2.5 text-sm text-[var(--text-muted)]">
                  {col.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2 leading-snug">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: "var(--accent-color)" }}
                      />
                      <span>{item[language]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education & Certifications */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[var(--accent-color)]" />
              <h2 className="font-pixel text-[10px] text-[var(--text-muted)]">
                {UI_COPY.about.educationTitle[language]}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {UI_COPY.about.educationItems.map((edu, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[var(--bg-surface-alt)]/70 border border-[var(--border-subtle)] p-3.5"
                >
                  <p className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                    {edu.title[language]}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">{edu.org[language]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Stack */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3">
            <h2 className="font-pixel text-[10px] text-[var(--text-muted)]">
              {UI_COPY.about.toolsTitle[language]}
            </h2>
            <div className="flex flex-wrap gap-2">
              {TOOLS_STACK.map((tool) => (
                <span
                  key={tool.pt}
                  className="text-xs font-medium px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-primary)]"
                >
                  {tool[language]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
