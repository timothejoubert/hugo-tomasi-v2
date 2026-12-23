import { asLink, createClient } from '@prismicio/client'
import { joinURL } from 'ufo'
import { ensureProtocol } from '../../app/utils/url'
import { repositoryName } from '../../prismic.config.json'
import { getPrismicLlmsProjects } from '../../shared/prismic-llms-projects'
import { getRoutePath, prismicDocumentType } from '../../shared/prismic-schema'

export default defineEventHandler(async (event) => {
    const { public: { site } } = useRuntimeConfig(event)
    const siteUrl = ensureProtocol(site.url)

    const [projects, { data: setting }] = await Promise.all([
        getPrismicLlmsProjects(repositoryName),
        createClient(repositoryName).getSingle(prismicDocumentType.SETTING),
    ])
    const socials = setting.publisher_socials.map(({ link }) => asLink(link)).filter(url => !!url)

    const lines = [
        `# ${setting.publisher_name || site.name}`,
        '',
        `> ${setting.website_description}`,
        '',
        '## Pages',
        '',
        `- [Accueil](${siteUrl}): showreel, expertises et derniers projets.`,
        `- [Projets](${joinURL(siteUrl, getRoutePath(prismicDocumentType.PROJECT_LISTING))}): tous les projets, à filtrer par métier.`,
        `- [À propos](${joinURL(siteUrl, getRoutePath(prismicDocumentType.ABOUT))}): présentation, façon de travailler et contact.`,
        '',
        '## Projets',
        '',
        ...projects.map(({ title, path, description }) => {
            const url = joinURL(siteUrl, path)
            return description ? `- [${title}](${url}): ${description}` : `- [${title}](${url})`
        }),
        '',
        '## Contact',
        '',
        ...(setting.publisher_email ? [`- Email : ${setting.publisher_email}`] : []),
        ...socials.map(url => `- ${url}`),
    ]

    setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
    return lines.join('\n')
})
