import { useMemo, useState } from "react";
import { Header, ActiveView } from "@/components/Header";
import { OrbitalHub } from "@/components/OrbitalHub";
import { AboutView } from "@/components/AboutView";
import { CaseStudyView } from "@/components/CaseStudyView";
import { CASE_STUDIES, Language, PillarId } from "@/data/portfolioData";

const Index = () => {
  const [activeView, setActiveView] = useState<ActiveView>("home");
  const [language, setLanguage] = useState<Language>("pt");
  const [activePillar, setActivePillar] = useState<PillarId | null>(null);
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);

  const activeCase = useMemo(
    () => CASE_STUDIES.find((c) => c.id === activeCaseId) ?? null,
    [activeCaseId]
  );

  const handleNavigate = (view: ActiveView) => {
    setActiveView(view);
    if (view !== "project") {
      setActiveCaseId(null);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenCase = (caseId: string) => {
    setActiveCaseId(caseId);
    setActiveView("project");
  };

  const handleBackToOrbit = () => {
    setActiveCaseId(null);
    setActiveView("home");
  };

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Header
        activeView={activeView}
        language={language}
        onNavigate={handleNavigate}
        onResetOrbit={() => setActivePillar(null)}
        onToggleLanguage={() => setLanguage((prev) => (prev === "pt" ? "en" : "pt"))}
      />

      <main>
        {activeView === "home" && (
          <OrbitalHub
            language={language}
            activePillar={activePillar}
            onSelectPillar={setActivePillar}
            onOpenCase={handleOpenCase}
          />
        )}

        {activeView === "about" && (
          <AboutView language={language} onBack={handleBackToOrbit} />
        )}

        {activeView === "project" && activeCase && (
          <CaseStudyView
            caseStudy={activeCase}
            language={language}
            onBackToOrbit={handleBackToOrbit}
            onOpenCase={handleOpenCase}
          />
        )}
      </main>
    </div>
  );
};

export default Index;
