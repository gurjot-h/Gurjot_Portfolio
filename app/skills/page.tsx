import type { Metadata } from "next";
import { skills } from "@/content/pages";
import { projects } from "@/content";
import { PageHeader } from "@/components/PageHeader";
import { Constellations } from "@/components/Constellations";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  // link each skill to the projects that list it in their tools or stack
  const usedIn = (skill: string) =>
    projects
      .filter((p) => [...p.snapshot.tools, ...p.systems.stack].some((t) => t.toLowerCase() === skill.toLowerCase()))
      .map((p) => ({ slug: p.slug, title: p.title }));
  const groups = skills.groups.map((g) => ({ name: g.name, skills: g.skills.map((s) => ({ name: s, projects: usedIn(s) })) }));
  return (
    <main className="container page">
      <PageHeader n="03" label="Skills" title="Constellations" intro={skills.intro} />
      <Constellations groups={groups} />
    </main>
  );
}
