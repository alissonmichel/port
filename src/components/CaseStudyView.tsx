import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Maximize2 } from "lucide-react";
import {
  assetUrl,
  CASE_STUDIES,
  CaseStudy,
  Language,
  UI_COPY,
} from "@/data/portfolioData";
import { LightboxModal } from "./LightboxModal";

interface CaseStudyViewProps {
  caseStudy: CaseStudy;
  language: Language;
  onBackToOrbit: () => void;
  onOpenCase: (caseId: string) => void;
}

export function CaseStudyView({
  caseStudy,
  language,
  onBackToOrbit,
  onOpenCase,
}: CaseStudyViewProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Project Chameleon theme override on documentElement
  useEffect(() => {
    document.documentElement.setAttribute("data-project-theme", caseStudy.theme);
    window.scrollTo({ top: 0, behavior: "smooth" });
    return () => {
      document.documentElement.removeAttribute("data-project-theme");
    };
  }, [caseStudy.id, caseStudy.theme]);

  // Continuous cycle across all case studies
  const currentIdx = CASE_STUDIES.findIndex((c) => c.id === caseStudy.id);
  const nextCase =
    CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length] ?? CASE_STUDIES[0];

  return (
    <article className="min-h-[100dvh] pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 max-w-6xl mx-auto panel-enter">
      {/* Top Row: Back Pill + Category Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
        <button
          type="button"
          onClick={onBackToOrbit}
          className="inline-flex items-center gap-2 font-pixel text-[10px] px-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] transition-colors"
          style={{ boxShadow: "var(--pill-shadow)" }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{UI_COPY.nav.backToOrbit[language]}</span>
        </button>

        <span className="font-pixel text-[10px] px-3.5 py-1.5 rounded-full border border-[var(--accent-color)] bg-[var(--accent-soft)] text-[var(--accent-color)]">
          {caseStudy.categoryBadge[language]}
        </span>
      </div>

      {/* 12-Column Case Header */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
        <div className="lg:col-span-7 space-y-4">
          <span className="font-pixel text-[10px] text-[var(--accent-color)] block">
            {caseStudy.eyebrow[language]}
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight text-[var(--text-primary)]">
            {caseStudy.title[language]}
          </h1>
          <p className="text-base text-[var(--text-muted)] leading-relaxed">
            {caseStudy.summary[language]}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {caseStudy.tags.map((tag) => (
              <span
                key={tag}
                className="font-pixel text-[9px] px-2.5 py-1 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-muted)]"
              >
                {tag}
              </span>
            ))}

            {caseStudy.externalUrl && (
              <a
                href={caseStudy.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-full transition-all hover:brightness-110 ml-auto sm:ml-2"
                style={{
                  backgroundColor: "var(--accent-color)",
                  color: "var(--accent-contrast)",
                }}
              >
                <span>
                  {caseStudy.externalLabel?.[language] ??
                    UI_COPY.caseView.externalCtaFallback[language]}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* 2x2 Metadata Spec Box */}
        <dl className="lg:col-span-5 grid grid-cols-2 gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--pill-shadow)]">
          <div>
            <dt className="font-pixel text-[9px] text-[var(--text-muted)] mb-1">
              {UI_COPY.caseView.metaContext[language]}
            </dt>
            <dd className="text-sm font-medium text-[var(--text-primary)]">
              {caseStudy.metadata.context[language]}
            </dd>
          </div>
          <div>
            <dt className="font-pixel text-[9px] text-[var(--text-muted)] mb-1">
              {UI_COPY.caseView.metaPeriod[language]}
            </dt>
            <dd className="text-sm font-medium text-[var(--text-primary)]">
              {caseStudy.metadata.period[language]}
            </dd>
          </div>
          <div>
            <dt className="font-pixel text-[9px] text-[var(--text-muted)] mb-1">
              {UI_COPY.caseView.metaRole[language]}
            </dt>
            <dd className="text-sm font-medium text-[var(--text-primary)]">
              {caseStudy.metadata.role[language]}
            </dd>
          </div>
          <div>
            <dt className="font-pixel text-[9px] text-[var(--text-muted)] mb-1">
              {UI_COPY.caseView.metaDeliverables[language]}
            </dt>
            <dd className="text-sm font-medium text-[var(--text-primary)]">
              {caseStudy.metadata.deliverables[language]}
            </dd>
          </div>
        </dl>
      </header>

      {/* Metrics / KPIs Strip */}
      {caseStudy.metrics.length > 0 && (
        <section className="mb-10 sm:mb-12 space-y-4">
          <h2 className="font-pixel text-[10px] text-[var(--text-muted)]">
            {UI_COPY.caseView.metricsTitle[language]}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {caseStudy.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 sm:p-5 min-w-0"
              >
                <span className="font-pixel text-[9px] text-[var(--accent-color)] block leading-snug">
                  {metric.label[language]}
                </span>
                <p className="font-display font-bold text-xl sm:text-3xl text-[var(--text-primary)] mt-1.5 tabular-nums break-words">
                  {metric.value}
                </p>
                <p className="text-[11px] sm:text-xs text-[var(--text-muted)] mt-1 leading-snug">
                  {metric.detail[language]}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Curatorial Pull-Quote */}
      {caseStudy.quote[language] && (
        <blockquote className="mb-10 sm:mb-12 pl-4 sm:pl-5 py-1 border-l-2 border-[var(--accent-color)] text-sm sm:text-lg italic text-[var(--text-primary)]/90 max-w-3xl">
          “{caseStudy.quote[language]}”
        </blockquote>
      )}

      {/* Curatorial Gallery Stream */}
      {caseStudy.gallery.length > 0 && (
        <section className="mb-10 sm:mb-12 space-y-4">
          <h2 className="font-pixel text-[10px] text-[var(--text-muted)]">
            {UI_COPY.caseView.galleryTitle[language]}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:gap-6">
            {caseStudy.gallery.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxIndex(idx);
                  }
                }}
                className="gallery-frame group relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden cursor-zoom-in shadow-[var(--shadow-card)] touch-manipulation"
              >
                <div className="w-full min-h-[210px] sm:min-h-[280px] bg-[var(--bg-surface-alt)] overflow-hidden flex items-center justify-center p-2.5 sm:p-4">
                  <img
                    src={assetUrl(item.image)}
                    alt={item.title[language]}
                    loading="lazy"
                    decoding="async"
                    className="max-w-full max-h-[60vh] sm:max-h-[520px] w-auto h-auto object-contain rounded-lg"
                  />
                </div>

                {/* Desktop Hover Curatorial Overlay + Always-Visible Mobile Caption */}
                <div className="curatorial-overlay p-4 sm:p-5 md:p-6 md:absolute md:inset-x-0 md:bottom-0 border-t border-[var(--border-subtle)] md:border-t-0 bg-[var(--bg-surface)] md:bg-transparent md:bg-gradient-to-t md:from-black/90 md:via-black/70 md:to-transparent text-[var(--text-primary)] md:text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <span className="font-pixel text-[9px] text-[var(--accent-color)] block">
                      {item.tag[language]}
                    </span>
                    <h3 className="font-display font-bold text-base sm:text-xl">
                      {item.title[language]}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] md:text-white/80 leading-relaxed">
                      {item.description[language]}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] px-3 py-1.5 rounded-full bg-[var(--bg-surface-alt)] md:bg-white/15 border border-[var(--border-subtle)] md:border-white/20 text-[var(--text-primary)] md:text-white shrink-0 self-start sm:self-end">
                    <Maximize2 className="w-3 h-3" />
                    <span>{UI_COPY.caseView.clickToZoom[language]}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Workflow Timeline (for Bellabeat / Automação) */}
      {caseStudy.workflowSteps && caseStudy.workflowSteps.length > 0 && (
        <section className="mb-14 space-y-4">
          <h2 className="font-pixel text-[10px] text-[var(--text-muted)]">
            {UI_COPY.caseView.workflowTitle[language]}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {caseStudy.workflowSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-pixel text-[10px] text-[var(--accent-color)]">
                    {step.step} //
                  </span>
                  <span className="font-pixel text-[9px] px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent-color)]">
                    {step.highlight[language]}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-[var(--text-primary)]">
                  {step.title[language]}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {step.description[language]}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Case Navigation */}
      <footer className="pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToOrbit}
          className="inline-flex items-center justify-center gap-2 font-pixel text-[10px] px-4 py-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-color)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{UI_COPY.nav.backToHomeOrbit[language]}</span>
        </button>

        {nextCase && (
          <button
            type="button"
            onClick={() => onOpenCase(nextCase.id)}
            className="inline-flex items-center justify-center gap-2 text-xs font-semibold px-5 py-2.5 rounded-full transition-all hover:brightness-110"
            style={{
              backgroundColor: "var(--accent-color)",
              color: "var(--accent-contrast)",
            }}
          >
            <span>
              {UI_COPY.nav.nextCase[language]}: {nextCase.title[language]}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </footer>

      <LightboxModal
        items={caseStudy.gallery}
        currentIndex={lightboxIndex}
        language={language}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </article>
  );
}
