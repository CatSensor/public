import cegepstLogo from '@/assets/partner-logo/cegepst.webp'
import hubLogo from '@/assets/partner-logo/hub-logo.webp'
import leviatLogo from '@/assets/partner-logo/leviat-legal.webp'
import tonEquipierLogo from '@/assets/partner-logo/ton-equipier.webp'

/** Partner marks and links. Names live in i18n under partners.items, matched by key. */
export const partnerAssets = {
  cegepst: { logo: cegepstLogo, url: 'https://www.cegepst.qc.ca/' },
  hub: { logo: hubLogo, url: 'https://hub-sorel-tracy.mathiscote.ca/' },
  tonequipier: { logo: tonEquipierLogo, url: 'https://www.tonequipier.com/' },
  leviat: { logo: leviatLogo, url: 'https://www.leviatlegal.com/' },
} as const

export type PartnerKey = keyof typeof partnerAssets
