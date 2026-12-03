import type { Publication } from '@/types'

export const formatPublicationVenue = ({ venue, year }: Pick<Publication, 'venue' | 'year'>) => {
  const yearLabel = year.toString()
  return venue.includes(yearLabel) ? venue : [venue, yearLabel].filter(Boolean).join(' ')
}
