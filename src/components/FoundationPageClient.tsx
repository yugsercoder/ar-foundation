"use client";

import { useState } from "react";
import { SITE_CONTENT } from "@/data/siteContent";
import { Footer } from "./Footer";
import { HeroKindnessStage } from "./HeroKindnessStage";
import { ImpactBuilder, type PledgeSelection } from "./ImpactBuilder";
import { LatestEventHero } from "./LatestEventHero";
import { LogoBurstLayer } from "./LogoBurstLayer";
import { Navbar } from "./Navbar";
import { PledgeDialog } from "./PledgeDialog";
import { ProgramsShowcase } from "./ProgramsShowcase";
import { ProjectsCarousel } from "./ProjectsCarousel";
import { StorySection } from "./StorySection";
import { WallOfHope } from "./WallOfHope";

export function FoundationPageClient() {
  const [pledgeOpen, setPledgeOpen] = useState(false);
  const [focusProject, setFocusProject] = useState<{
    projectId: string;
    nonce: number;
  } | null>(null);
  const [pledgeSelection, setPledgeSelection] = useState<PledgeSelection>({
    amount: 1500,
    currency: "PHP",
    frequency: "monthly",
  });

  const handleOpenDefaultPledge = () => {
    setPledgeOpen(true);
  };

  const handleCommitPledge = (selection: PledgeSelection) => {
    setPledgeSelection(selection);
    setPledgeOpen(true);
  };

  const handleHighlightLatestEvent = () => {
    setFocusProject({
      projectId: SITE_CONTENT.latestEvent.projectId,
      nonce: Date.now(),
    });
  };

  return (
    <>
      <Navbar onOpenPledge={handleOpenDefaultPledge} />
      <main>
        <LatestEventHero
          onOpenPledge={handleOpenDefaultPledge}
          onViewEvent={handleHighlightLatestEvent}
        />
        <HeroKindnessStage onOpenPledge={handleOpenDefaultPledge} />
        <StorySection />
        <ProjectsCarousel focusRequest={focusProject} />
        <ProgramsShowcase />
        <ImpactBuilder
          selection={pledgeSelection}
          onChangeSelection={setPledgeSelection}
          onCommitPledge={handleCommitPledge}
        />
        <WallOfHope />
      </main>
      <Footer onOpenPledge={handleOpenDefaultPledge} />
      <PledgeDialog
        open={pledgeOpen}
        selection={pledgeSelection}
        onChangeSelection={setPledgeSelection}
        onClose={() => setPledgeOpen(false)}
      />
      <LogoBurstLayer />
    </>
  );
}
