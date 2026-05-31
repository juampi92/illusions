import type { Component } from 'svelte';

export interface IllusionMeta {
  slug: string;
  title: string;
  description: Component | string;
  order: number;
}

const metaModules = import.meta.glob<{ meta: IllusionMeta }>(
  '/src/routes/**/meta.ts',
  { eager: true }
);

export function loadAllIllusions(): IllusionMeta[] {
  const illusions: IllusionMeta[] = [];

  for (const [, module] of Object.entries(metaModules)) {
    illusions.push(module.meta);
  }

  return illusions.sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    return a.title.localeCompare(b.title);
  });
}

export function getAdjacentIllusions(slug: string): { prev?: IllusionMeta; next?: IllusionMeta } {
  const all = loadAllIllusions();
  const index = all.findIndex((m) => m.slug === slug);

  return {
    prev: index > 0 ? all[index - 1] : undefined,
    next: index < all.length - 1 ? all[index + 1] : undefined
  };
}

export function getAllSlugs(): string[] {
  return loadAllIllusions().map((m) => m.slug);
}
