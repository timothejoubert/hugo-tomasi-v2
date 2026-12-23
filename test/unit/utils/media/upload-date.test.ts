import { describe, expect, it } from 'vitest'
import { getVideoUploadDate } from '~/utils/media/upload-date'

describe('getVideoUploadDate', () => {
    it('finds a listed video whatever its URL form', () => {
        expect(getVideoUploadDate('https://youtu.be/wAD0rp20zVM?si=x')).toBe('2024-05-23T09:36:28-07:00')
    })

    it('keeps the day of the Vimeo oEmbed date', () => {
        expect(getVideoUploadDate('https://vimeo.com/786243875', '2023-01-04 07:14:05')).toBe('2023-01-04')
    })

    it.each([undefined, null, '', 'unknown'])('gives nothing for an unlisted video dated %s', (date) => {
        expect(getVideoUploadDate('https://youtu.be/dQw4w9WgXcQ', date)).toBeUndefined()
    })
})
