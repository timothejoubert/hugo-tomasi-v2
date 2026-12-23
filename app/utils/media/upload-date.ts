/**
 * Date a video was published on its platform (schema.org `uploadDate`), undefined when unknown.
 * `oembedDate` is Vimeo's `upload_date` (`2023-01-04 07:14:05`), only its day is kept: it has no time zone.
 */
export function getVideoUploadDate(date: string | null | undefined, oembedDate?: unknown) {
    if (date) return date

    return typeof oembedDate === 'string' ? oembedDate.match(/^\d{4}-\d{2}-\d{2}/)?.[0] : undefined
}
