import { SCROLL_CONFIG } from '~/config/section'

export function useNavScroll() {
    const handleNavClick = (item: { link: string }, event: Event) => {
        if (item.link === '#about') {
            event.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
        } else if (item.link === '#handcraft' || item.link === '#contact') {
            const isMobile = window.innerWidth < SCROLL_CONFIG.MOBILE_BREAKPOINT
            if (isMobile) {
                event.preventDefault()
                const id = item.link.replace('#', '')
                const el = document.getElementById(id)
                if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * SCROLL_CONFIG.ANCHOR_OFFSET_RATIO
                    window.scrollTo({ top, behavior: 'smooth' })
                }
            }
        }
    }

    return { handleNavClick }
}