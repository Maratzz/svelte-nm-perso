import { error } from '@sveltejs/kit'
import { doorBySlug } from '$lib/utils/doors'

export const load = ({ params }) => {
  const door = doorBySlug(params.slug)
  if (!door) error(404, "Ce secret n'existe pas (encore)")
  return { door }
};