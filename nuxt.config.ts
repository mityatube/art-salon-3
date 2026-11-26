// https://nuxt.com/docs/api/configuration/nuxt-config
import {process} from "std-env";

export default defineNuxtConfig({
    ssr: false,
    app: {
        baseURL: process.env.NODE_ENV === 'production' ? '/art-salon-3/' : '/',
        head: {
            title: "Художественный салон — Картины и народные промыслы в Кирове",
            meta: [
                {charset: 'utf-8'},
                {name: 'viewport', content: 'width=device-width, initial-scale=1'},
                {
                    name: 'description',
                    content: 'Художественный салон на Никитской в Кирове. Картины современных вятских художников, Дымковская игрушка, народные промыслы. Более 25 лет на рынке.'
                },
                {
                    property: 'og:title',
                    content: 'Художественный салон — Картины и народные промыслы в Кирове'
                },
                {
                    property: 'og:description',
                    content: 'Художественный салон на Никитской в Кирове. Картины современных вятских художников, Дымковская игрушка, народные промыслы.'
                },
                {
                    property: 'og:type',
                    content: 'website'
                },
                {
                    property: 'og:image',
                    content: process.env.NODE_ENV === 'production'
                        ? 'https://mityatube.github.io/art-salon-3/logoVyatkaArt.svg'
                        : '/logoVyatkaArt.svg'
                }
            ],
            link: [
                {
                    rel: 'icon',
                    type: 'image/svg+xml',
                    href: '/logoVyatkaArt.svg'
                },
                {
                    rel: 'preconnect',
                    href: 'https://fonts.googleapis.com'
                },
                {
                    rel: 'preconnect',
                    href: 'https://fonts.gstatic.com',
                    crossorigin: ''
                },
                {
                    rel: 'stylesheet',
                    href: 'https://fonts.googleapis.com/css2?family=PT+Serif:ital,wght@0,400;0,700;1,400;1,700&display=swap'
                },
                {
                    rel: 'stylesheet',
                    href: process.env.NODE_ENV === 'production'
                        ? '/art-salon-3/fonts/Zen_Kaku_Gothic_New/fonts.css'
                        : '/fonts/Zen_Kaku_Gothic_New/fonts.css'
                }
            ]
        },
    },
    build: {
        transpile: ['vuetify'],
    },

    vite: {
        define: {
            'process.env.DEBUG': false,
        },
    },
    compatibilityDate: '2025-07-15',
    devtools: {enabled: true},
    modules: ['vuetify-nuxt-module'],
    vuetify: {
        moduleOptions: {
            ssrClientHints: {
                prefersColorScheme: false,
            },
        },
        vuetifyOptions: {
            theme: {
                defaultTheme: 'light',
            },
        },
    },
    css: ['~/assets/main.scss']
})