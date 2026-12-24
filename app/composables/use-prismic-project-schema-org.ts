import { toRef } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { isFilled } from '@prismicio/client'
import type { EmbedField, OEmbedExtra, VideoOEmbed } from '@prismicio/client'
import { joinURL } from 'ufo'
import { ensureProtocol } from '~/utils/url'
import { getEmbedIframeUrl } from '~/utils/media/embed'
import { getVideoUploadDate } from '~/utils/media/upload-date'
import { getFilledLinkToWeb } from '~/utils/prismic/filled'
import { getSchemaOrgIdentityId } from '~/utils/schema-org'
import { getPrismicMetaSource } from '#shared/prismic-meta'
import type { ProjectPageDocument } from '~~/prismicio-types'

interface PrismicProjectSchemaOrgBreadcrumbEntry {
    name: string
    item: string
}

interface PrismicProjectSchemaOrgMeta {
    /** Ancestor listing(s) (e.g. home/archive) the project is reached from — this project's own
     * entry is appended automatically, callers only pass what comes before it. */
    breadcrumb?: PrismicProjectSchemaOrgBreadcrumbEntry[]
}

/** schema.org `CreativeWork` node for a project document. There's no Prismic field to select a
 * more specific subtype (`VisualArtwork`, `Photograph`, etc.) — `@type` always falls back to the
 * generic `CreativeWork`, which is a safe default across any kind of creative portfolio. */
export function usePrismicProjectSchemaOrg(documentOrRef: MaybeRefOrGetter<ProjectPageDocument | null | undefined>, meta: PrismicProjectSchemaOrgMeta = {}) {
    const doc = toRef(documentOrRef)
    if (!doc.value) return

    const { data } = doc.value
    const siteUrl = ensureProtocol(useRuntimeConfig().public.site.url)
    const canonicalUrl = joinURL(siteUrl, useRoute().path)
    const { description } = getPrismicMetaSource(doc.value)
    const title = data.title || doc.value.uid
    const agencies = data.agencies?.filter(({ name }) => name) ?? []
    const embed = data.embed as EmbedField<VideoOEmbed & OEmbedExtra>
    const hasVideo = isFilled.embed(embed) && embed.type === 'video'
    // `CreativeWork` has no dedicated nuxt-schema-org resolver (see the module-level comment
    // below), so none of its relation properties go through the identity-linking pass that
    // Article/WebPage get automatically — a short `{ '@id': '#identity' }` reference wouldn't be
    // expanded/matched against the graph's actual (fully-qualified) node id. Building that exact
    // id ourselves is what makes this resolve to the same Person defined in
    // app/plugins/prismic-schema-org.ts, standard JSON-LD `@id` matching (by exact string) does
    // the rest, independently of nuxt-schema-org's own resolution pipeline.
    const identityId = getSchemaOrgIdentityId(siteUrl)

    useSchemaOrg([
        {
            '@type': 'CreativeWork',
            'name': title,
            'description': description,
            'image': isFilled.image(data.main_media) ? data.main_media.url : undefined,
            'dateCreated': isFilled.date(data.creation_date) ? data.creation_date : undefined,
            'url': canonicalUrl,
            'creator': { '@id': identityId },
            'funder': data.client ? { '@type': 'Organization', 'name': data.client } : undefined,
            'producer': agencies.length
                ? agencies.map(({ name, link }) => ({ '@type': 'Organization', 'name': name, 'url': getFilledLinkToWeb(link)?.url }))
                : undefined,
            'keywords': doc.value.tags.length ? doc.value.tags.join(', ') : undefined,
            'video': hasVideo
                ? defineVideo({
                    name: embed.title || title,
                    description: description,
                    thumbnailUrl: embed.thumbnail_url || undefined,
                    uploadDate: getVideoUploadDate(data.video_upload_date, embed.upload_date),
                    embedUrl: getEmbedIframeUrl(embed.embed_url),
                })
                : undefined,
        },
        defineBreadcrumb({
            // Mutable copy: the definer's input type rejects the inferred entries
            itemListElement: [
                ...(meta.breadcrumb || []),
                { name: title, item: canonicalUrl },
            ] as { name: string, item: string }[],
        }),
    ])
}
