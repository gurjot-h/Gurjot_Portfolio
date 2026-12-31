import type { Project } from "./types";
import projectOne from "./projects/project-one";
import projectTwo from "./projects/project-two";
import projectThree from "./projects/project-three";

// To add a project: create a file in content/projects/ and add it here.
export const projects: Project[] = [projectOne, projectTwo, projectThree].sort((a, b) => a.order - b.order);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
