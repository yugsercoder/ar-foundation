"use client";

import { useCallback, useEffect, useState } from "react";
import { SITE_CONTENT, type PageId } from "@/data/siteContent";
import type { PledgeSelection } from "@/lib/impact";
import { ClickSparkLayer } from "./ClickSparkLayer";
import { DonatePageView } from "./DonatePageView";
import { EventsPreviewSection } from "./EventsPreviewSection";
import { Footer } from "./Footer";
import { HeroKindnessStage } from "./HeroKindnessStage";
import { LatestEventHero } from "./LatestEventHero";
import { LogoBurstLayer } from "./LogoBurstLayer";
import { Navbar } from "./Navbar";
import { OpeningWelcomeCurtain } from "./OpeningWelcomeCurtain";
import { PageTransitionVeil } from "./PageTransitionVeil";
import { ProjectsPageView } from "./ProjectsPageView";
import { ScholarsPageView } from "./ScholarsPageView";
import { ScholarsPreviewSection } from "./ScholarsPreviewSection";
import { StorySection } from "./StorySection";
import { WallOfHope } from "./WallOfHope";
import { WallOfHopePageView } from "./WallOfHopePageView";

const PAGE_ORDER: Record<PageId, number> = {
  home: 0,
  scholars: 1,
  projects: 2,
  wishes: 3,
  donate: 4,
};

function parseHashToPage(hash: string): PageId {
  const clean = hash.replace("#", "").toLowerCase();
  if (
    clean === "scholars" ||
    clean === "projects" ||
    clean === "wishes" ||
    clean === "donate" ||
    clean === "home"
  ) {
    return clean;
  }
  return "home";
}

export function FoundationPageClient() {
  const [activePage, setActivePage] = useState<PageId>("home");
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [transitionNonce, setTransitionNonce] = useState(0);
  const [showOpeningCurtain, setShowOpeningCurtain] = useState(true);
  const [isInitialHomeVisit, setIsInitialHomeVisit] = useState(true);
  const [focusProject, setFocusProject] = useState<{
    projectId: string;
    nonce: number;
  } | null>(null);
  const [focusScholar, setFocusScholar] = useState<{
    scholarId: string;
    nonce: number;
  } | null>(null);
  const [pledgeSelection, setPledgeSelection] = useState<PledgeSelection>({
    amount: 1500,
    currency: "PHP",
    frequency: "monthly",
  });

  // Sync with browser URL hash (#home, #scholars, #projects, #wishes, #donate)
  useEffect(() => {
    const initial = parseHashToPage(window.location.hash);
    if (initial !== "home") {
      setActivePage(initial);
      setShowOpeningCurtain(false);
      setIsInitialHomeVisit(false);
    }

    const onHashChange = () => {
      const next = parseHashToPage(window.location.hash);
      setActivePage((prev) => {
        if (next !== prev) {
          setDirection(
            PAGE_ORDER[next] >= PAGE_ORDER[prev] ? "forward" : "backward"
          );
          setTransitionNonce((n) => n + 1);
        }
        return next;
      });
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigateTo = useCallback(
    (nextPage: PageId, options?: { projectId?: string; scholarId?: string }) => {
      if (nextPage !== activePage) {
        setShowOpeningCurtain(false);
        setIsInitialHomeVisit(false);
        setDirection(
          PAGE_ORDER[nextPage] >= PAGE_ORDER[activePage]
            ? "forward"
            : "backward"
        );
        setActivePage(nextPage);
        setTransitionNonce((n) => n + 1);
      }

      if (options?.projectId) {
        setFocusProject({ projectId: options.projectId, nonce: Date.now() });
      } else {
        setFocusProject(null);
      }

      if (options?.scholarId) {
        setFocusScholar({ scholarId: options.scholarId, nonce: Date.now() });
      } else {
        setFocusScholar(null);
      }

      if (typeof window !== "undefined") {
        const nextHash = `#${nextPage}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, "", nextHash);
        }
        if (!options?.projectId && !options?.scholarId) {
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "auto"
              : "smooth",
          });
        }
      }
    },
    [activePage]
  );

  const handleGoDonate = useCallback(() => {
    navigateTo("donate");
  }, [navigateTo]);

  const handleOpenProject = useCallback(
    (projectId: string) => {
      navigateTo("projects", { projectId });
    },
    [navigateTo]
  );

  const handleOpenScholar = useCallback(
    (scholarId: string) => {
      navigateTo("scholars", { scholarId });
    },
    [navigateTo]
  );

  const handleOpeningComplete = useCallback(() => {
    setShowOpeningCurtain(false);
  }, []);

  const transitionClass =
    transitionNonce === 0
      ? ""
      : direction === "forward"
        ? "page-transition-forward"
        : "page-transition-backward";

  return (
    <>
      <OpeningWelcomeCurtain
        active={showOpeningCurtain && activePage === "home"}
        onComplete={handleOpeningComplete}
      />

      <Navbar
        activePage={activePage}
        transitionNonce={transitionNonce}
        onNavigate={(page) => navigateTo(page)}
        onGoDonate={handleGoDonate}
      />

      <main key={activePage} className={transitionClass}>
        {activePage === "home" && (
          <>
            <LatestEventHero
              isInitialOpening={isInitialHomeVisit}
              onGoDonate={handleGoDonate}
              onViewEvent={() =>
                handleOpenProject(SITE_CONTENT.latestEvent.projectId)
              }
            />
            <HeroKindnessStage onOpenPledge={handleGoDonate} />
            <ScholarsPreviewSection
              onMeetAllScholars={() => navigateTo("scholars")}
              onSelectScholar={handleOpenScholar}
            />
            <StorySection />
            <EventsPreviewSection
              onReadMoreProject={handleOpenProject}
              onViewAllProjects={() => navigateTo("projects")}
            />
            <WallOfHope onOpenWallPage={() => navigateTo("wishes")} />
          </>
        )}

        {activePage === "scholars" && (
          <ScholarsPageView
            focusRequest={focusScholar}
            onGoDonate={handleGoDonate}
          />
        )}

        {activePage === "projects" && (
          <ProjectsPageView
            focusRequest={focusProject}
            onGoDonate={handleGoDonate}
          />
        )}

        {activePage === "wishes" && <WallOfHopePageView />}

        {activePage === "donate" && (
          <DonatePageView
            selection={pledgeSelection}
            onChangeSelection={setPledgeSelection}
          />
        )}
      </main>

      <Footer
        onNavigate={(page) => navigateTo(page)}
        onGoDonate={handleGoDonate}
      />
      <PageTransitionVeil
        transitionNonce={transitionNonce}
        direction={direction}
      />
      <LogoBurstLayer />
      <ClickSparkLayer />
    </>
  );
}
