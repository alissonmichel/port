import { useState } from "react";
import { Check, Mail, Menu, X } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { Language, PROFILE, UI_COPY } from "@/data/portfolioData";

export type ActiveView = "home" | "about" | "project";

interface HeaderProps {
  activeView: ActiveView;
  language: Language;
  onNavigate: (view: ActiveView) => void;
  onResetOrbit: () => void;
  onToggleLanguage: () => void;
}

export function Header({
  activeView,
  language,
  onNavigate,
  onResetOrbit,
  onToggleLanguage,
}: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDark = theme === "dark";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleBrandClick = () => {
    onResetOrbit();
    onNavigate("home");
    setMobileOpen(false);
  };

  const handleNavClick = (view: "home" | "about") => {
    if (view === "home") onResetOrbit();
    onNavigate(view);
    setMobileOpen(false);
  };

  const isPortfolioActive = activeView === "home" || activeView === "project";

  return (
    <header className="shell-header fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Left: Brand + Pixel Tag */}
        <button
          type="button"
          onClick={handleBrandClick}
          className="flex items-center gap-2.5 group text-left rounded-md py-1"
          aria-label={PROFILE.displayName}
        >
          <span className="font-display font-bold text-sm sm:text-base tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-color)] transition-colors">
            {PROFILE.name}
          </span>
          <span className="hidden sm:inline-flex items-center font-pixel text-[10px] px-2 py-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] group-hover:border-[var(--accent-color)] group-hover:text-[var(--accent-color)] transition-colors">
            {PROFILE.tag}
          </span>
        </button>

        {/* Center/Right Desktop Navigation */}
        <div className="hidden md:flex items-center gap-5 lg:gap-6">
          <nav className="flex items-center gap-5" aria-label="Navegação principal">
            <button
              type="button"
              onClick={() => handleNavClick("home")}
              className={`relative h-16 flex items-center text-sm font-medium transition-colors ${
                isPortfolioActive
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {UI_COPY.nav.portfolio[language]}
              {isPortfolioActive && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                  style={{ backgroundColor: "var(--accent-color)" }}
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick("about")}
              className={`relative h-16 flex items-center text-sm font-medium transition-colors ${
                activeView === "about"
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {UI_COPY.nav.about[language]}
              {activeView === "about" && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                  style={{ backgroundColor: "var(--accent-color)" }}
                />
              )}
            </button>
          </nav>

          {/* PT / EN Switch */}
          <button
            type="button"
            onClick={onToggleLanguage}
            className="font-pixel text-[10px] px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--accent-color)] transition-colors"
            aria-label={language === "pt" ? "Switch to English" : "Mudar para Português"}
          >
            <span className={language === "pt" ? "text-[var(--text-primary)] font-bold" : ""}>
              PT
            </span>
            <span className="mx-1 opacity-40">/</span>
            <span className={language === "en" ? "text-[var(--text-primary)] font-bold" : ""}>
              EN
            </span>
          </button>

          {/* LIGHT / DARK Sliding Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-color)] transition-colors"
            aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
          >
            <span
              className={`font-pixel text-[9px] transition-colors ${
                !isDark ? "text-[var(--text-primary)]" : "text-[var(--text-muted)] opacity-60"
              }`}
            >
              LIGHT
            </span>
            <span
              className="relative w-7 h-4 rounded-full transition-colors duration-200 flex items-center px-0.5"
              style={{
                backgroundColor: isDark ? "var(--accent-color)" : "var(--bg-surface-alt)",
              }}
            >
              <span
                className={`w-3 h-3 rounded-full transition-transform duration-200 shadow-sm ${
                  isDark ? "translate-x-3 bg-[#0D1117]" : "translate-x-0 bg-[#111827]"
                }`}
              />
            </span>
            <span
              className={`font-pixel text-[9px] transition-colors ${
                isDark ? "text-[var(--text-primary)]" : "text-[var(--text-muted)] opacity-60"
              }`}
            >
              DARK
            </span>
          </button>

          {/* Copy Email CTA (Zero Layout Shift via Grid Stack) */}
          <button
            type="button"
            onClick={handleCopyEmail}
            className="px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 hover:brightness-110 active:scale-[0.98] shadow-sm"
            style={{
              backgroundColor: "var(--accent-color)",
              color: "var(--accent-contrast)",
            }}
          >
            <span className="copy-btn-stack">
              <span
                className={`inline-flex items-center gap-1.5 ${
                  copied ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{PROFILE.email}</span>
              </span>
              <span
                className={`inline-flex items-center gap-1.5 font-pixel text-[10px] ${
                  copied ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>{UI_COPY.nav.copied[language]}</span>
              </span>
            </span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="font-pixel text-[10px] px-2.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            {language.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="font-pixel text-[9px] px-2.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            {isDark ? "DARK" : "LIGHT"}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
            aria-label="Abrir menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-4 space-y-3 panel-enter">
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              isPortfolioActive
                ? "bg-[var(--accent-soft)] text-[var(--accent-color)]"
                : "text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
            }`}
          >
            {UI_COPY.nav.portfolio[language]}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("about")}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              activeView === "about"
                ? "bg-[var(--accent-soft)] text-[var(--accent-color)]"
                : "text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
            }`}
          >
            {UI_COPY.nav.about[language]}
          </button>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="w-full px-4 py-2.5 rounded-full text-xs font-medium flex items-center justify-center gap-2"
            style={{
              backgroundColor: "var(--accent-color)",
              color: "var(--accent-contrast)",
            }}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Mail className="w-3.5 h-3.5" />}
            <span>{copied ? UI_COPY.nav.copied[language] : PROFILE.email}</span>
          </button>
        </div>
      )}
    </header>
  );
}
