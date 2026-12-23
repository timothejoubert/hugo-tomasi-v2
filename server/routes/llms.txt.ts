import { asLink, createClient } from '@prismicio/client'
import { joinURL } from 'ufo'
import { ensureProtocol } from '../../app/utils/url'
import { repositoryName } from '../../prismic.config.json'
import { getPrismicLlmsProjects } from '../../shared/prismic-llms-projects'
import { getRoutePath, prismicDocumentType } from '../../shared/prismic-schema'

function toLlmsLink(title: string | null, url: string, description?: string | null) {
    return description ? `- [${title}](${url}): ${description}` : `- [${title}](${url})`
}

export default defineEventHandler(async (event) => {
    const { public: { site } } = useRuntimeConfig(event)
    const siteUrl = ensureProtocol(site.url)

    const client = createClient(repositoryName)
    const [projects, { data: setting }, ...pages] = await Promise.all([
        getPrismicLlmsProjects(repositoryName),
        client.getSingle(prismicDocumentType.SETTING),
        client.getSingle(prismicDocumentType.HOME),
        client.getSingle(prismicDocumentType.PROJECT_LISTING),
        client.getSingle(prismicDocumentType.ABOUT),
    ])
    const socials = setting.publisher_socials.map(({ link }) => asLink(link)).filter(url => !!url)

    const lines = [
        `# ${setting.publisher_name || site.name}`,
        '',
        `> ${setting.website_description}`,
        '',
        '## Pages',
        '',
        ...pages.map(({ type, data }) => toLlmsLink(data.title, joinURL(siteUrl, getRoutePath(type)), data.meta_description)),
        '',
        '## Projets',
        '',
        ...projects.map(({ title, path, description }) => toLlmsLink(title, joinURL(siteUrl, path), description)),
        '',
        '## Contact',
        '',
        ...(setting.publisher_email ? [`- Email : ${setting.publisher_email}`] : []),
        ...socials.map(url => `- ${url}`),
    ]

    setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
    return lines.join('\n')
})
