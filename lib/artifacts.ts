// Artifact content is loaded from static JSON + markdown at build time.
// In the prototype, artifact content is inlined here for simplicity.

import artifactIndex from '@/content/northbridge/artifacts.json';

export interface ArtifactMeta {
  id: string;
  moduleId: number;
  title: string;
  type: string;
  summary: string;
  file: string;
  tags: string[];
  flagToSet?: string;
  contradicts?: string[];
  isRedHerring?: boolean;
}

export const artifactMeta: ArtifactMeta[] = artifactIndex as ArtifactMeta[];

export function getArtifactsByModule(moduleId: number): ArtifactMeta[] {
  return artifactMeta.filter(a => a.moduleId === moduleId);
}

export function getArtifactById(id: string): ArtifactMeta | undefined {
  return artifactMeta.find(a => a.id === id);
}
