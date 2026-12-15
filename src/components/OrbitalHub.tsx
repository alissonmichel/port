import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Sparkles, X } from "lucide-react";
import {
  assetUrl,
  CASE_STUDIES,
  CaseStudy,
  Language,
  PillarConfig,
  PillarId,
  PILLARS,
  PROFILE,
  UI_COPY,
} from "@/data/portfolioData";

interface OrbitalHubProps {
  language: Language;
  activePillar: PillarId | null;
  onSelectPillar: (pillar: PillarId | null) => void;
  onOpenCase: (caseId: string) => void;
}

export function OrbitalHub({
  language,
  activePillar,
  onSelectPillar,
  onOpenCase,
}: OrbitalHubProps) {
  const [hoveredPillar, setHoveredPillar] = useState<PillarId | null>(null);
  const [skinPulseKey, setSkinPulseKey] = useState(0);

  // Determine which avatar skin is active: click-locked pillar takes precedence, then hover, then base
  const effectivePillar = activePillar ?? hoveredPillar;

  const currentAvatarSrc = useMemo(() => {
    if (!effectivePillar) return assetUrl(PROFILE.avatarBase);
    const found = PILLARS.find((p) => p.id === effectivePillar);
    return assetUrl(found ? found.avatarSkin : PROFILE.avatarBase);
  }, [effectivePillar]);

  useEffect(() => {
    setSkinPulseKey((k) => k + 1);
  }, [currentAvatarSrc]);

  // Close radial branch with ESC
  useEffect(() => {
    if (!activePillar) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onSelectPillar(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePillar, onSelectPillar]);

  const branchCases = useMemo(() => {
    if (!activePillar) return [];
    return CASE_STUDIES.filter((c) => c.pillar === activePillar);
  }, [activePillar]);

  const handlePillarClick = (pillarId: PillarId) => {
    onSelectPillar(activePillar === pillarId ? null : pillarId);
  };

  const renderPillarNode = (pillar: PillarConfig, align: "left" | "right") => {
    const isSelected = activePillar === pillar.id;
    const isDimmed = activePillar !== null && !isSelected;
    const isHovered = hoveredPillar === pillar.id;
    const floatClass = pillar.floatVariant === "a" ? "orbit-float-a" : "orbit-float-b";

    return (
      <button
        key={pillar.id}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handlePillarClick(pillar.id);
        }}
        onMouseEnter={() => setHoveredPillar(pillar.id)}
        onMouseLeave={() => setHoveredPillar((prev) => (prev === pillar.id ? null : prev))}
        aria-pressed={isSelected}
        className={`orbit-node group relative flex flex-col items-center focus-visible:outline-none transition-all duration-300 touch-manipulation ${
          isDimmed ? "opacity-25 grayscale scale-95" : "opacity-100"
        }`}
      >
        <div
          className={`${floatClass} flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.06]`}
        >
          {/* Floating Pixel Icon */}
          <div className="relative w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 flex items-center justify-center">
            <div
              className={`absolute inset-2 rounded-full blur-xl transition-opacity duration-300 ${
                isSelected || isHovered ? "opacity-55" : "opacity-0 group-hover:opacity-45"
              }`}
              style={{ backgroundColor: pillar.accentHint }}
            />
            <img
              src={assetUrl(pillar.icon)}
              alt={pillar.label[language]}
              className="relative w-full h-full object-contain pixelated drop-shadow-[0_12px_20px_rgba(0,0,0,0.35)]"
            />
          </div>

          {/* Pillar Label Pill */}
          <span
            className={`mt-2 inline-flex items-center gap-1.5 font-pixel text-[10px] sm:text-[11px] px-3.5 py-1.5 rounded-full border transition-all duration-200 ${
              isSelected
                ? "border-[var(--accent-color)] bg-[var(--accent-color)] text-[var(--accent-contrast)] shadow-md"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] group-hover:border-[var(--accent-color)]"
            }`}
            style={{
              boxShadow: isSelected ? undefined : "var(--pill-shadow)",
            }}
          >
            <span>{pillar.label[language]}</span>
          </span>

          <span
            className={`mt-1.5 text-[11px] text-[var(--text-muted)] max-w-[170px] text-center leading-snug hidden sm:block transition-opacity duration-200 ${
              align === "left" ? "md:text-center" : "md:text-center"
            } ${isSelected || isHovered ? "opacity-100" : "opacity-75"}`}
          >
            {pillar.shortTag[language]}
          </span>
        </div>
      </button>
    );
  };

  const renderBranchCard = (project: CaseStudy, index: number) => {
    return (
      <button
        key={project.id}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenCase(project.id);
        }}
        style={{ animationDelay: `${index * 70}ms` }}
        className="panel-enter group text-left rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 hover:border-[var(--accent-color)] p-3.5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-3.5 w-full touch-manipulation"
      >
        {project.thumbnail ? (
          <div className="w-16 h-12 rounded-lg overflow-hidden bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] shrink-0">
            <img
              src={assetUrl(project.thumbnail)}
              alt={project.title[language]}
              className={`w-full h-full ${
                project.thumbnail.includes("icone") ? "object-contain p-1.5 pixelated" : "object-cover"
              } group-hover:scale-105 transition-transform duration-300`}
            />
          </div>
        ) : null}

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-pixel text-[9px] text-[var(--accent-color)] truncate">
              {project.tags.slice(0, 3).join(" • ")}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-color)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
          </div>
          <h3 className="font-display font-bold text-sm text-[var(--text-primary)] line-clamp-2 leading-snug mt-0.5">
            {project.title[language]}
          </h3>
          <p className="text-[11px] text-[var(--text-muted)] line-clamp-2 mt-0.5 leading-snug">
            {project.shortDesc[language]}
          </p>
        </div>
      </button>
    );
  };

  const automacaoPillar = PILLARS[0];
  const dadosPillar = PILLARS[1];

  return (
    <section
      onClick={() => activePillar && onSelectPillar(null)}
      className="min-h-[100dvh] pt-16 flex flex-col justify-between items-center relative overflow-hidden px-4 sm:px-6 pb-5 sm:pb-7"
    >
      {/* Subtle radial spotlight behind bust */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full opacity-20 blur-3xl transition-colors duration-500"
        style={{
          background:
            effectivePillar === "automacao"
              ? "radial-gradient(circle, rgba(249,115,22,0.42) 0%, transparent 70%)"
              : "radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)",
        }}
      />

      {/* 1. Top Prompt Pill */}
      <div
        className={`relative z-20 mt-4 sm:mt-5 transition-opacity duration-300 ${
          activePillar ? "opacity-85" : "opacity-100"
        }`}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (activePillar) onSelectPillar(null);
          }}
          className="inline-flex items-center gap-2 font-pixel text-[9px] sm:text-[10px] px-4 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]"
          style={{ boxShadow: "var(--pill-shadow)" }}
        >
          <Sparkles className="w-3 h-3 text-[var(--accent-color)]" />
          <span>
            {activePillar ? UI_COPY.home.promptActive[language] : UI_COPY.home.promptIdle[language]}
          </span>
        </button>
      </div>

      {/* 2. Center Orbital Stage */}
      <div className="relative z-20 w-full max-w-6xl mx-auto flex-1 flex flex-col items-center justify-center my-2">
        {/* Desktop SVG Dashed Connector Arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 180"
          className={`hidden md:block pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-[92%] max-w-[880px] h-36 transition-opacity duration-300 ${
            activePillar ? "opacity-25" : "opacity-65"
          }`}
          fill="none"
        >
          {/* Left Arc to Automação */}
          <path
            d="M 450 8 Q 250 28 115 130"
            stroke="var(--text-muted)"
            strokeWidth="1.4"
            strokeDasharray="3.5 4.5"
          />
          <circle cx="115" cy="130" r="3" fill="var(--text-muted)" />
          {/* Center Vertical Dashed Line to Avatar */}
          <path
            d="M 450 8 L 450 74"
            stroke="var(--text-muted)"
            strokeWidth="1.4"
            strokeDasharray="3.5 4.5"
          />
          <circle cx="450" cy="74" r="3" fill="var(--text-muted)" />
          {/* Right Arc to Dados */}
          <path
            d="M 450 8 Q 650 28 785 130"
            stroke="var(--text-muted)"
            strokeWidth="1.4"
            strokeDasharray="3.5 4.5"
          />
          <circle cx="785" cy="130" r="3" fill="var(--text-muted)" />
        </svg>

        {/* Desktop 3-Column Stage: Left Pillar | Center Avatar | Right Pillar */}
        <div className="w-full grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 md:gap-6 lg:gap-10 relative">
          {/* Left Desktop Pillar: AUTOMAÇÃO */}
          <div className="hidden md:flex flex-col items-center justify-center relative">
            {renderPillarNode(automacaoPillar, "left")}

            {/* Radial Branch Cards for AUTOMAÇÃO on Desktop */}
            {activePillar === "automacao" && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="hidden md:flex flex-col gap-2.5 w-[310px] lg:w-[340px] mt-4 relative z-30"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 26"
                  className="w-24 h-6 mx-auto -mt-2 mb-0.5 overflow-visible"
                  fill="none"
                >
                  <path
                    d="M 60 0 L 60 24"
                    stroke="var(--accent-color)"
                    strokeWidth="2"
                    className="radial-filament"
                  />
                  <circle cx="60" cy="24" r="3.5" fill="var(--accent-color)" />
                </svg>
                {branchCases.map((project, idx) => renderBranchCard(project, idx))}
              </div>
            )}
          </div>

          {/* Center Pixel-Art Avatar Rig */}
          <div className="relative flex flex-col items-center justify-end mx-auto">
            <div
              key={skinPulseKey}
              className="avatar-skin-pulse relative flex items-end justify-center aspect-[3/4] h-[200px] sm:h-[265px] md:h-[clamp(245px,44vh,390px)] select-none"
            >
              <img
                src={currentAvatarSrc}
                alt="Alisson Oliveira — Avatar Pixel Art"
                className="w-full h-full object-contain object-bottom pixelated drop-shadow-[0_18px_32px_rgba(0,0,0,0.45)]"
              />
            </div>

            {/* Subtle skin indicator badge when previewing/locked */}
            <div
              className={`mt-1 font-pixel text-[9px] px-2.5 py-0.5 rounded-full border transition-all duration-200 ${
                effectivePillar
                  ? "opacity-100 translate-y-0 border-[var(--accent-color)] bg-[var(--accent-soft)] text-[var(--accent-color)]"
                  : "opacity-0 -translate-y-1 pointer-events-none border-transparent"
              }`}
            >
              {effectivePillar === "automacao"
                ? language === "pt"
                  ? "MODO: AUTOMAÇÃO INDUSTRIAL"
                  : "MODE: INDUSTRIAL AUTOMATION"
                : effectivePillar === "dados"
                ? language === "pt"
                  ? "MODO: ANALISTA DE DADOS"
                  : "MODE: DATA ANALYST"
                : "BASE"}
            </div>
          </div>

          {/* Right Desktop Pillar: DADOS */}
          <div className="hidden md:flex flex-col items-center justify-center relative">
            {renderPillarNode(dadosPillar, "right")}

            {/* Radial Branch Cards for DADOS on Desktop */}
            {activePillar === "dados" && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="hidden md:flex flex-col gap-2 w-[320px] lg:w-[360px] mt-3 relative z-30 max-h-[42vh] overflow-y-auto pr-1"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 22"
                  className="w-24 h-5 mx-auto -mt-1 mb-0.5 shrink-0 overflow-visible"
                  fill="none"
                >
                  <path
                    d="M 60 0 L 60 20"
                    stroke="var(--accent-color)"
                    strokeWidth="2"
                    className="radial-filament"
                  />
                  <circle cx="60" cy="20" r="3.5" fill="var(--accent-color)" />
                </svg>
                {branchCases.map((project, idx) => renderBranchCard(project, idx))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile 2-Column Pillars Grid + Mobile Branch Drawer */}
        <div className="md:hidden w-full max-w-md mt-4">
          <div className="grid grid-cols-2 gap-4 items-start">
            {renderPillarNode(automacaoPillar, "left")}
            {renderPillarNode(dadosPillar, "right")}
          </div>

          {activePillar && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-5 p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 space-y-2.5 panel-enter"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="flex items-center justify-between px-1">
                <span className="font-pixel text-[10px] text-[var(--accent-color)]">
                  {activePillar === "automacao"
                    ? automacaoPillar.label[language]
                    : dadosPillar.label[language]}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectPillar(null)}
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] p-1 rounded"
                  aria-label={UI_COPY.home.closeBranch[language]}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2">
                {branchCases.map((project, idx) => renderBranchCard(project, idx))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3. Bottom Hero Typography & Status */}
      <div
        className={`relative z-20 text-center transition-all duration-300 ${
          activePillar ? "opacity-30 grayscale" : "opacity-100"
        }`}
      >
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-none tracking-tight text-[var(--text-primary)]">
          {PROFILE.name}
        </h1>
        <p className="mt-2 text-xs sm:text-sm md:text-base text-[var(--text-muted)] max-w-2xl mx-auto">
          {UI_COPY.home.subtitle[language]}
        </p>
        <div className="mt-3 inline-flex items-center font-pixel text-[9px] sm:text-[10px] px-3.5 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]">
          {UI_COPY.home.status[language]}
        </div>
      </div>
    </section>
  );
}
