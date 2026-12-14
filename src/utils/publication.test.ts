import { describe, expect, it } from 'vitest'

import { formatPublicationVenue } from './publication'

describe('formatPublicationVenue', () => {
  it('appends the year when the venue omits it', () => {
    expect(formatPublicationVenue({ venue: 'NeurIPS', year: 2024 })).toBe('NeurIPS 2024')
  })

  it('keeps a venue that already carries the year', () => {
    expect(formatPublicationVenue({ venue: 'ACL 2023', year: 2023 })).toBe('ACL 2023')
  })
})
