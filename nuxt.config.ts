import { repositoryName } from './prismic.config.json'
import svgLoader from 'vite-svg-loader'
import { PREVIEW_PATH } from './app/constants/prismic-preview'
import { I18N_DEFAULT_LOCALE, I18N_LOCALES } from './i18n/i18n'
import { version } from './package.json'
import { getLegacyRedirects } from './shared/legacy-redirects'
import { getPrismicAliasRedirects, prismicDocumentRoutes } from './shared/prismic-schema'
import { getPrismicSitemapUrls } from './shared/prismic-sitemap-urls'
import { getImageSizes, IMAGE_SCREENS } from './app/utils/media/image'
import { VIDEOJS_ELEMENTS } from './app/constants/videojs'

// const isDev = process.env.NODE_ENV === 'development'
const isProd = process.env.NUXT_PUBLIC_SITE_ENV === 'production'

// https://nuxt.com/docs/api/configuration/nuxt-config
const redirects = { ...getPrismicAliasRedirects(), ...getLegacyRedirects() }

export default defineNuxtConfig({
    modules: [
        '@nuxt/eslint',
        '@nuxt/fonts',
        '@nuxt/icon',
        '@nuxt/image',
        '@nuxtjs/i18n',
        '@nuxtjs/prismic',
        '@nuxtjs/sitemap',
        '@nuxtjs/robots',
        'nuxt-schema-org',
        '@vueuse/nuxt',
        'nuxt-vitalizer',
    ],
    plugins: [],
    devtools: { enabled: true },
    app: {
        // Fade between pages, see app/assets/scss/transitions/_fade.scss
        pageTransition: { name: 'page', mode: 'out-in' },
        head: {
            link: [
                { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
                { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
                { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
                { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
                { rel: 'manifest', href: '/site.webmanifest' },
                // No crossorigin: Prismic images are fetched as no-cors <img>, a CORS connection wouldn't be reused
                { rel: 'preconnect', href: 'https://images.prismic.io' },
            ],
            // Without JS no `load` listener ends VPrismicImage's blur-up. In the body: a <noscript> in the
            // <head> breaks @nuxt/icon, which inserts its styles before a head node it no longer finds
            noscript: [{ innerHTML: '<style>img[data-blur-up]{filter:none}</style>', tagPosition: 'bodyClose' }],
            meta: [
                { name: 'theme-color', content: '#151515' },
            ],
            // Cloudflare Web Analytics : sans cookie, actif uniquement en prod
            // pour ne pas polluer les stats avec le trafic de dev local.
            script: process.env.NUXT_PUBLIC_ANALYTICS_CLOUDFLARE_TOKEN
                ? [
                    {
                        'defer': true,
                        'src': 'https://static.cloudflareinsights.com/beacon.min.js',
                        'data-cf-beacon': JSON.stringify({ token: process.env.NUXT_PUBLIC_ANALYTICS_CLOUDFLARE_TOKEN }),
                    },
                ]
                : [],
        },
    },

    css: ['~~/app/assets/scss/main.scss'],

    vue: {
        compilerOptions: {
            // Video.js 10 web components (VPrismicVideo): list each tag, never a prefix rule
            isCustomElement: tag => VIDEOJS_ELEMENTS.includes(tag),
        },
    },

    // https://nuxtseo.com/site-config — shared by @nuxtjs/sitemap and @nuxtjs/robots
    site: {
        url: process.env.NUXT_PUBLIC_SITE_URL,
        name: process.env.NUXT_PUBLIC_SITE_NAME,
        indexable: process.env.NUXT_PUBLIC_SITE_ENV === 'production',
    },
    runtimeConfig: {
        public: {
            version,
            site: {
                name: 'Hugo Tomasi | Staging',
                url: 'https://hugo-tomasi.netlify.app',
                env: 'staging',
            },
            pageIntro: {
                enabled: true,
                persistence: 'sessionStorage',
                storageKey: 'page-intro-seen',
            },
            analytics: {
                cloudflareToken: '',
            },
        },
    },

    routeRules: {
        // Redirect prismicDocumentRoutes' `alias` paths (e.g. /projets, /projects) to their canonical route.
        ...redirects,
        // No X-Frame-Options: Prismic's Page Builder embeds /slice-simulator in an iframe
        '/**': {
            headers: {
                'X-Content-Type-Options': 'nosniff',
                'Referrer-Policy': 'strict-origin-when-cross-origin',
                'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
            },
        },
        // Prismic preview resolution and the Slice Simulator both need a live server on every
        // request (draft content, postMessage payloads from the Page Builder) — excluded from
        // prerendering so they're served by the Netlify Function instead of a build-time HTML file.
        [`${PREVIEW_PATH}/**`]: { prerender: false },
        '/slice-simulator/**': { prerender: false },
    },

    experimental: {
        asyncContext: true,
    },

    compatibilityDate: '2025-07-15',
    nitro: {
        // Hybrid rendering: static pages are still prerendered at build time (crawled from '/'),
        // but /preview and /slice-simulator (excluded above via routeRules) are served on demand
        // by the Netlify Function this preset generates.
        preset: 'netlify',
        prerender: {
            // `nuxt generate` enables link-crawling automatically; plain `nuxt build` (needed here
            // for the Netlify Function to exist) doesn't, so it has to be turned on explicitly to
            // keep prerendering every static page reachable from '/'.
            crawlLinks: true,
            // '/' seeds the crawler (it normally defaults to this, but setting `routes` explicitly
            // overrides that default). llms.txt isn't linked from anywhere in the app.
            routes: ['/', '/llms.txt'],
            // Redirect routes (aliases, old site) must NOT be prerendered: their meta-refresh stub `.html`
            // would shadow the real redirect rule Netlify reads from `_redirects`.
            ignore: [(path: string) => path in redirects],
            // Flat `page.html` files instead of `page/index.html`: Netlify 301-redirects a bare `/page`
            // to `/page/` when a directory exists, which conflicts with canonical URLs (no trailing slash).
            autoSubfolderIndex: false,
        },
    },
    vite: {
        build: {
            // If the generated svg-sprite file is under 4kb, the build process converts it to an inlined base64 file,
            // which breaks the use of icons.
            assetsInlineLimit: 0,
        },
        css: {
            preprocessorOptions: {
                scss: {
                    additionalData: '@use "assets/scss/_resources.scss" as *;',
                    quietDeps: true,
                },
            },
        },
        plugins: [
            // https://github.com/jpkleemans/vite-svg-loader?tab=readme-ov-file#setup
            svgLoader({
                svgoConfig: {
                    multipass: true,
                    plugins: [
                        {
                            name: 'preset-default',
                            params: {
                                overrides: {
                                    removeTitle: false,
                                    // viewBox is required to resize SVGs with CSS.
                                    // @see https://github.com/svg/svgo/issues/1128
                                    removeViewBox: false,
                                },
                            },
                        },
                    ],
                },
                defaultImport: 'url',
            }),
        ],
    },

    typescript: {
        // TS 6+ no longer auto-includes every @types package — nuxt.config.ts needs Node's `process` types.
        nodeTsConfig: {
            compilerOptions: {
                types: ['node'],
            },
        },
    },

    postcss: {
        plugins: {
            // https://github.com/cuth/postcss-pxtorem?tab=readme-ov-file#options
            'postcss-pxtorem': {
                propList: ['*'],
                exclude: /(node_modules|scss\/export)/i,
            },
        },
    },

    hooks: {
        // The crawler only follows links: a document listed in the sitemap but linked from no page is still
        // reachable by its URL, so it must be generated too.
        'nitro:config': async (nitroConfig) => {
            const urls = await getPrismicSitemapUrls(repositoryName)
            nitroConfig.prerender ??= {}
            nitroConfig.prerender.routes = [...(nitroConfig.prerender.routes ?? []), ...urls.map(url => url.loc)]
        },
    },

    eslint: {
        config: {
            stylistic: {
                indent: 4,
            },
        },
    },
    // https://i18n.nuxtjs.org/docs/getting-started/usage
    i18n: {
        strategy: 'prefix_except_default',
        // One locale: nothing to detect, and no language cookie to set. Revisit when adding a locale
        detectBrowserLanguage: false,
        defaultLocale: I18N_DEFAULT_LOCALE,
        locales: I18N_LOCALES.map(locale => ({
            code: locale,
            file: `nuxt.${locale}.json`,
        })),
        compilation: {
            strictMessage: false, // Message can contains HTML tag
        },
    },
    // https://nuxt.com/modules/icon#usage
    icon: {
        componentName: 'NuxtIcon',
        serverBundle: {
            collections: ['material-symbols'],
        },
        // Scans source files for literal `prefix:name` icon ids (VIcon's `name` prop is always written
        // as one full literal, e.g. `material-symbols:cancel`) and bakes matches into the client bundle —
        // avoids a runtime API fetch that doesn't exist once the site is deployed as a static build.
        clientBundle: {
            scan: true,
        },
    },

    // https://image.nuxt.com/get-started/configuration
    image: {
        // Every image comes from Prismic (served by imgix) — also types useImage() options against it.
        provider: 'imgix',
        imgix: {
            baseURL: '',
        },
        quality: 70,
        // Our breakpoints, overriding and extending @nuxt/image's; `getImageSizes()` builds `sizes` from them
        screens: { ...IMAGE_SCREENS },
        // 2x candidates too: without them a retina screen (and any width between two breakpoints) gets a
        // blurry image. `sizes` must list every breakpoint: each key yields one width, at its lower bound.
        densities: [1, 2],
        presets: {
            default: {
                sizes: getImageSizes({ xs: '100vw' }),
            },
        },
    },
    prismic: {
        endpoint: repositoryName,
        preview: PREVIEW_PATH,
        toolbar: true,
        clientConfig: {
            routes: [...prismicDocumentRoutes],
        },
    },

    // https://nuxtseo.com/robots/getting-started/introduction
    robots: {
        disallow: [PREVIEW_PATH, '/slice-simulator'],
    },

    // https://nuxtseo.com/sitemap/getting-started/introduction
    sitemap: {
        enabled: isProd,
        exclude: [`${PREVIEW_PATH}/**`, '/slice-simulator/**'],
        // Static page routes (home/archive/about) are auto-discovered from app/pages — only
        // project uids need resolving explicitly, see shared/prismic-sitemap-urls.ts.
        urls: () => getPrismicSitemapUrls(repositoryName),
    },

    // https://github.com/johannschopplich/nuxt-vitalizer
    vitalizer: {
        // Disable prefetch to avoid render-blocking requests for async chunks.
        disablePrefetchLinks: true,
        // Disable preload to avoid render-blocking requests for async chunks.
        disablePreloadLinks: true,
    },
})
