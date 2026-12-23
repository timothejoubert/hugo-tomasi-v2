import { describe, expect, it } from 'vitest'
import { getVideoUploadDate } from '~/utils/media/upload-date'

describe('getVideoUploadDate', () => {
    it('prefers the date filled in Prismic', () => {
        expect(getVideoUploadDate('2024-05-23', '2023-01-04 07:14:05')).toBe('2024-05-23')
    })

    it('keeps the day of the Vimeo oEmbed date', () => {
        expect(getVideoUploadDate(null, '2023-01-04 07:14:05')).toBe('2023-01-04')
    })

    it.each([undefined, null, '', 'unknown'])('gives nothing for a video dated %s', (date) => {
        expect(getVideoUploadDate(null, date)).toBeUndefined()
    })
})
