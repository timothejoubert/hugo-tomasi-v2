import { parseEmbedUrl } from './embed'

// shortcut: read on YouTube and Vimeo, whose date the Prismic embed field doesn't keep. Replace with a Prismic field if videos are added often.
const UPLOAD_DATES: Record<string, string> = {
    '-56vxUnsTQM': '2018-10-16T03:15:59-07:00',
    '-CEdFkz_BgQ': '2020-01-14T08:00:05-08:00',
    '5DMFoyw323A': '2025-01-14T06:55:30-08:00',
    'PYyoKzlUAZA': '2024-11-08T05:57:02-08:00',
    'cCu60Kbd4Eo': '2017-12-01T02:08:45-08:00',
    'f2SHOFIFNLw': '2025-08-18T05:58:22-07:00',
    'hcf7-ukl6j8': '2025-03-31T01:32:26-07:00',
    'mJ7MQEv4G2k': '2018-10-16T03:36:47-07:00',
    'qh1XQ9nuFbE': '2018-10-10T06:05:00-07:00',
    'skbQ3d8wmzc': '2018-03-19T02:36:12-07:00',
    'tUqUTDQcqGc': '2020-03-02T08:04:25-08:00',
    'vBsTSehgtvo': '2022-12-12T04:15:30-08:00',
    'wAD0rp20zVM': '2024-05-23T09:36:28-07:00',
    '557987465': '2021-06-02',
}

/**
 * Date a video was published on its platform (schema.org `uploadDate`), undefined when unknown.
 * `oembedDate` is Vimeo's `upload_date` (`2023-01-04 07:14:05`), only its day is kept: it has no time zone.
 */
export function getVideoUploadDate(url: string, oembedDate?: unknown) {
    const id = parseEmbedUrl(url)?.id
    if (id && UPLOAD_DATES[id]) return UPLOAD_DATES[id]

    return typeof oembedDate === 'string' ? oembedDate.match(/^\d{4}-\d{2}-\d{2}/)?.[0] : undefined
}
