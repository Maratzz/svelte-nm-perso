import type { Component } from 'svelte'

export interface Door {
  slug: string
  title: string
  component: Component
}

const files = import.meta.glob('../doors/day-*.md', {
    import: 'default',
    eager: true,
}) as Record<string, Component>

// slug + title live in the array, day N matches day-N.md (index 0 = day 1).
const META: { slug: string; title: string }[] = [
  { slug: 'scratchy-making-of', title: 'Scratchy' },
  { slug: 'lorelei-draft', title: 'Lorelei' },
  { slug: 'dr-terry-cavanagh', title: 'Le docteur Cavanagh' },
  { slug: 'scratchy-making-of-2', title: 'Scratchest'},
  { slug: '1000xresist', title: '1000xResist' },
  { slug: 'immortality', title: 'Immortality' },
  { slug: 'botw', title: 'Breath of the Wild' },
  { slug: '100-mots-jeux', title: 'Quelques jeux en 100 mots' },
  { slug: 'hellblade-brouillon', title: 'Hellblade' },
  { slug: 'scratchy-making-of-3', title: 'Scratchestest' },
  { slug: 'sotc-regards-croises-1', title: "L'ombre des colosses #1" },
  { slug: 'critters-for-sale', title: 'Critters for Sale' },
  { slug: '100-mots-jeux-supplementaires', title: "D'autres jeux en 100 mots" },
  { slug: 'sotc-regards-croises-2', title: "L'ombre colosses #2" }
  // ...25 entries
]

export const Doors: Door[] = META.map((meta, i) => {
  const day = String(i + 1).padStart(2, '0')
  const component = files[`../doors/day-${day}.md`]
  if (!component) throw new Error(`Missing markdown file: day-${day}.md`)
  return { ...meta, component }
})

export function doorBySlug(slug: string): Door | undefined {
  return Doors.find((d) => d.slug === slug)
}