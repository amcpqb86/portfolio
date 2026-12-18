// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    '@vueuse/nuxt',
    'nuxt-og-image',
    'motion-v/nuxt',
    // L'ancienne version (/v1) n'est accessible qu'en dev : hors dev, ses routes
    // sont retirées du routeur, donc /v1 renvoie une 404 en prod.
    (_options, nuxt) => {
      if (nuxt.options.dev) return
      nuxt.hook('pages:extend', (pages) => {
        for (let i = pages.length - 1; i >= 0; i--) {
          const path = pages[i]!.path
          if (path === '/v1' || path.startsWith('/v1/')) pages.splice(i, 1)
        }
      })
    }
  ],

  devtools: {
    enabled: true
  },

  runtimeConfig: {
    public: {
      amelienDevUmamiId: "",
      abFrUmamiId: ""
    }
  },

  css: ['~/assets/css/main.css'],

  // @nuxt/fonts (inclus avec @nuxt/ui) : graisses de Vollkorn à charger
  fonts: {
    families: [
      { name: 'Vollkorn', provider: 'google', weights: [400, 500, 600, 700], styles: ['normal', 'italic'] }
    ]
  },

  app: {
    head: {
      title: "Amélien BERNARD",
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/_favicons/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/_favicons/favicon-96x96.png' },
        { rel: 'shortcut icon', href: '/_favicons/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/_favicons/apple-touch-icon.png' },
        { rel: 'manifest', href: '/_favicons/site.webmanifest' },
      ],
      meta: [
        { name: 'apple-mobile-web-app-title', content: 'Amélien BERNARD' },
      ]
    }
  },

  compatibilityDate: '2024-11-01',

  nitro: {
    prerender: {
      routes: [
        '/',
        // Not linked from the site, so the crawler wouldn't find them.
        '/dvd-library/confidentialite',
        '/dvd-library/assistance',
        '/starshelf/confidentialite',
        '/starshelf/assistance',
        '/sonar/confidentialite',
        '/sonar/assistance'
      ],
      crawlLinks: true
    }
  }
})
