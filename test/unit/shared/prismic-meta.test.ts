import { describe, expect, it } from 'vitest'
import { getPrismicMetaSource } from '#shared/prismic-meta'

const image = (url: string) => ({ url, alt: null, copyright: null, dimensions: { width: 100, height: 50 }, id: url, edit: { x: 0, y: 0, zoom: 1, background: 'transparent' } }) as never
const emptyImage = { url: null, alt: null, copyright: null, dimensions: { width: null, height: null }, id: null, edit: { x: 0, y: 0, zoom: 1, background: 'transparent' } } as never

describe('getPrismicMetaSource', () => {
    it('reads the SEO fields', () => {
        const source = getPrismicMetaSource({
            type: 'about_page',
            data: { meta_title: 'About', meta_description: 'SEO', meta_image: image('seo.jpg'), title: 'Title', main_media: image('page.jpg') },
        })

        expect(source).toMatchObject({ title: 'About', description: 'SEO', ogType: 'website' })
        expect(source.image).toMatchObject({ url: 'seo.jpg' })
    })

    it('falls back to the page title, text and image', () => {
        const content = [{ type: 'paragraph', text: 'About the studio.', spans: [] }]
        const source = getPrismicMetaSource({ type: 'about_page', data: { title: 'Title', content, meta_image: emptyImage, main_media: image('page.jpg') } })

        expect(source).toMatchObject({ title: 'Title', description: 'About the studio.' })
        expect(source.image).toMatchObject({ url: 'page.jpg' })
    })

    it('has no title, description or image when nothing is set', () => {
        expect(getPrismicMetaSource({ type: 'home_page', data: { meta_image: emptyImage } })).toEqual({
            title: undefined,
            description: undefined,
            image: undefined,
            ogType: 'website',
        })
    })

    it('makes a project an article', () => {
        expect(getPrismicMetaSource({ type: 'project_page', data: {} }).ogType).toBe('article')
    })
})
