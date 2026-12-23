import { describe, expect, it } from 'vitest'
import { getLegacyRedirects } from '#shared/legacy-redirects'

const redirects = getLegacyRedirects()

describe('getLegacyRedirects', () => {
    it('sends each of the 20 projects of the old site to its page', () => {
        const projects = Object.values(redirects).filter(({ redirect }) => redirect.to.startsWith('/projets/'))

        expect(projects).toHaveLength(20)
        expect(redirects['/nu-glass']).toEqual({ redirect: { to: '/projets/nu-glass', statusCode: 301 } })
    })

    it('follows a renamed project', () => {
        expect(redirects['/campagne-digitale-institut-pour-les-savoir-faire-francais']?.redirect.to).toBe('/projets/savoir-faire-francais')
    })

    it('sends the archives to the project listing', () => {
        expect(redirects['/category/**']?.redirect.to).toBe('/projets')
        expect(redirects['/tag/**']?.redirect.to).toBe('/projets')
    })
})
