// The case study template. Every project page is built from its content file
// in /content/projects — you shouldn't need to edit this file to add content.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNextProject, getProject, projects } from "@/content";
import { BackButton } from "@/components/BackButton";
import { ProgressHUD } from "@/components/ProgressHUD";
import {
  caseStudySections, Crew, Debrief, FlightLog, Hero, KeyDecisions, MissionBrief, NextMission, Product, Snapshot, Systems, Telemetry,
} from "@/components/case-study/Sections";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.tagline } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = getNextProject(slug);
  const sections = caseStudySections.filter((s) => (s.id === "decisions" ? p.decisions.length > 0 : s.id === "telemetry" ? p.telemetry.stats.length > 0 || !!p.telemetry.findings?.length : true));

  return (
    <>
      <BackButton />
      <ProgressHUD sections={sections} />
      <main className="container">
        <Hero p={p} />
        <Snapshot p={p} />
        <MissionBrief p={p} />
        <Crew p={p} />
        <FlightLog p={p} />
        <KeyDecisions p={p} />
        <Product p={p} />
        <Systems p={p} />
        <Telemetry p={p} />
        <Debrief p={p} />
        <NextMission next={next} />
      </main>
    </>
  );
}
