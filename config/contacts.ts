export interface SocialLink {
  name: string
  href: string
  icon: string
  tooltip: string
  isSvg?: boolean
}

export interface ScheduleItem {
  days: string
  hours: string
}

export const contactInfo = {
  address: 'Киров, ул. Никитская, 99А',
  phone: '+7 (8332) 65-13-40',
  phoneHref: 'tel:+78332651340',
  email: 'mail@art-vyatka.ru',
  emailHref: 'mailto:mail@art-vyatka.ru',
  schedule: [
    { days: 'Пн – Пт', hours: '10:00 – 18:00' },
    { days: 'Сб – Вс', hours: '11:00 – 16:00' }
  ] as ScheduleItem[],
  socials: [
    { name: 'vk', href: 'https://vk.com/hudsalonkirov', icon: 'mdi-vk', tooltip: 'ВКонтакте' },
    { name: 'telegram', href: 'https://t.me/artshopkirov', icon: 'mdi-telegram', tooltip: 'Телеграм' },
    { name: 'yandex-maps', href: 'https://yandex.com/maps/org/khudozhestvenny_salon/1104185169/', icon: 'yandex-maps-svgrepo-com.svg', tooltip: 'Яндекс Карты', isSvg: true },
    { name: '2gis', href: 'https://2gis.ru/kirov/firm/8163302605593105', icon: '2gis-svgrepo-com.svg', tooltip: '2ГИС', isSvg: true }
  ] as SocialLink[],
  mapSrc: 'https://2gis.ru/kirov/search/%D1%85%D1%83%D0%B4%D0%BE%D0%B6%D0%B5%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D1%8B%D0%B9%20%D1%81%D0%B0%D0%BB%D0%BE%D0%BD%20%D0%90.%D0%9D.%20%D0%AE%D1%80%D1%87%D0%B5%D0%BD%D0%BA%D0%BE?m=49.672626%2C58.604197%2F16.8'
}
