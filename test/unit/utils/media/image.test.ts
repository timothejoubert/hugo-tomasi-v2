import { describe, expect, it } from 'vitest'
import { limitSrcset } from '~/utils/media/image'

describe('limitSrcset', () => {
    const srcset = 'a.jpg?w=400 400w, a.jpg?w=800 800w, a.jpg?w=1600 1600w'
    const getSrc = (width: number) => `a.jpg?w=${width}`

    it('replaces the candidates wider than the source by one at its width', () => {
        expect(limitSrcset(srcset, 1000, getSrc)).toBe('a.jpg?w=400 400w, a.jpg?w=800 800w, a.jpg?w=1000 1000w')
    })

    it('adds no candidate when one is at the source width', () => {
        expect(limitSrcset(srcset, 800, getSrc)).toBe('a.jpg?w=400 400w, a.jpg?w=800 800w')
    })

    it('keeps a srcset that fits the source', () => {
        expect(limitSrcset(srcset, 1600, getSrc)).toBe(srcset)
    })

    it('serves a source narrower than every candidate at its own width', () => {
        expect(limitSrcset(srcset, 300, getSrc)).toBe('a.jpg?w=300 300w')
    })

    it('keeps a density srcset as is', () => {
        expect(limitSrcset('a.jpg?w=400 1x, a.jpg?w=800 2x', 500, getSrc)).toBe('a.jpg?w=400 1x, a.jpg?w=800 2x')
    })
})
