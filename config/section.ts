export const COLORS = {
    PRIMARY: '#E8AC66',
    PRIMARY_LIGHT: '#F1C38F',
    LIGHT_GRAY: '#f4f4f4',
    WHITE: '#FFFFFF',
    DARK_BG: '#1a1a2e',
    BLACK: '#000000',
    FOOTER_BG: '#2D8062',
    BORDER_GRAY: 'rgb(223, 222, 222)',
    BORDER_BLACK: 'rgb(0, 0, 0)',
    BTN_HOVER_BG: '#dddddd',
} as const

export const SCROLL_CONFIG = {
    TOP_THRESHOLD: 300,
    ANCHOR_OFFSET_RATIO: 0.09,
    MOBILE_BREAKPOINT: 960,
} as const

export const MAP_IFRAME_SRC = 'https://platform.2gis.ru/api/map-constructor/widget?id=bd5a8fb1-4361-4bc7-ab8f-c1300d32068e'