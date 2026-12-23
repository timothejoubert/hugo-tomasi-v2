import { prismicDocumentType } from '~~/shared/prismic-schema'

export function usePrismicSettingsDocument() {
    return usePrismicFetchDocument(prismicDocumentType.SETTING)
}
