import { asText, type ImageField, type KeyTextField, type RichTextField } from '@prismicio/client'
import { prismicDocumentType } from './prismic-schema'

/** What a document gives the page meta, before any image URL is built. */
export interface PrismicMetaSource {
    title: string | undefined
    description: string | undefined
    /** Prismic image for social previews. Undefined means the site default applies. */
    image: ImageField | undefined
    ogType: 'website' | 'article'
}

/** Fields a page type may expose: the SEO tab first, then the page's own content as fallback. */
interface PageData {
    meta_title?: KeyTextField
    meta_description?: KeyTextField
    meta_image?: ImageField
    title?: KeyTextField
    excerpt?: RichTextField
    content?: RichTextField
    main_media?: ImageField
}

type MetaDocument = { type: string, data: object }

function getPageMetaSource(data: PageData): PrismicMetaSource {
    return {
        title: data.meta_title || data.title || undefined,
        description: data.meta_description || asText(data.excerpt) || asText(data.content) || undefined,
        image: data.meta_image?.url ? data.meta_image : data.main_media?.url ? data.main_media : undefined,
        ogType: 'website',
    }
}

/** A type with rules of its own (fallbacks, Open Graph type) adds a function here; the others use their SEO fields. */
const metaSourceByType: Partial<Record<string, (document: MetaDocument) => PrismicMetaSource>> = {
    [prismicDocumentType.PROJECT]: document => ({ ...getPageMetaSource(document.data), ogType: 'article' }),
}

/** Title, description, share image and Open Graph type of a document, with the fallbacks of its type. */
export function getPrismicMetaSource(document: MetaDocument): PrismicMetaSource {
    return (metaSourceByType[document.type] ?? (doc => getPageMetaSource(doc.data)))(document)
}
