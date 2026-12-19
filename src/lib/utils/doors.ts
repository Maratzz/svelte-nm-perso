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
  { slug: '01-scratchy-making-of', title: 'Scratchy' },
  { slug: '02-lorelei-draft', title: 'Lorelei' },
  { slug: '03-dr-terry-cavanagh', title: 'Le docteur Cavanagh' },
  { slug: '04-scratchy-making-of-2', title: 'Scratchest'},
  { slug: '05-1000xresist', title: '1000xResist' },
  { slug: '06-immortality', title: 'Immortality' },
  { slug: '07-botw', title: 'Breath of the Wild' },
  { slug: '08-100-mots-jeux', title: 'Quelques jeux en 100 mots' },
  { slug: '09-hellblade-brouillon', title: 'Hellblade' },
  { slug: '10-scratchy-making-of-3', title: 'Scratchestest' },
  { slug: '11-sotc-regards-croises-1', title: "L'ombre des colosses #1" },
  { slug: '12-critters-for-sale', title: 'Critters for Sale' },
  { slug: '13-100-mots-jeux-supplementaires', title: "D'autres jeux en 100 mots" },
  { slug: '14-sotc-regards-croises-2', title: "L'ombre des colosses #2" },
  { slug: '15-jv-art-du-geste', title: "Jeux de mains" },
  { slug: '16-idees-inktober-1', title: 'Inktober 1 à 10' },
  { slug: '17-bientot-les-textes', title: 'futurs textes' },
  { slug: '18-idees-inktober-2', title: 'Inktober 11 à 20'},
  { slug: '19-naissancee', title: 'NaissanceE' },
  { slug: '20-idees-inktober-3', title: 'Inktober 21 à 31'},
  { slug: '21-zelda', title: 'Les jeux Zelda'},
  { slug: '22-witness', title: 'The Witness' },
  { slug: '23-celestial', title: 'Celestial' },
  { slug: '24-axiomes-jv', title: 'Axiomes JV'},
  { slug: '25-slave-of-god', title: 'Slave of God' }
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