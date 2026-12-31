/**
 * Delivery links. Import this file only from the thank-you route.
 * These downloads are not paywalled, so they must not ship on the sales page.
 */
export const bookingUrl =
  'https://calendar.superhuman.com/book/11UX5hC5mtgYp5qgpF/5bcVy'

export type Deliverable = {
  grokTemplateUrl: string | null
  grokPendingEmail: boolean
  claudeZipUrl: string | null
  setupVideoUrl: string | null
}

export const deliverables: Record<string, Deliverable> = {
  'chief-of-staff': {
    grokTemplateUrl: 'https://x.ai/bot/hFLT4eIic8H4iUlAcQ9Oh',
    grokPendingEmail: false,
    claudeZipUrl:
      'https://drive.google.com/uc?export=download&id=1QR6zfKyTpjZjbJES4XMHU9H-bKodcsXq',
    setupVideoUrl: null,
  },
  'buyer-coordinator': {
    grokTemplateUrl: 'https://x.ai/bot/-EvLOlH8MncU36vadNqI9',
    grokPendingEmail: false,
    claudeZipUrl:
      'https://drive.google.com/uc?export=download&id=1-7P2A-xgNnNW2ZowqUACAmqxTL4L5zCc',
    setupVideoUrl: null,
  },
  'appointment-setter': {
    grokTemplateUrl: null,
    grokPendingEmail: true,
    claudeZipUrl:
      'https://drive.google.com/uc?export=download&id=1OnkcDp_XHi2qC23gG-ha9GXuR_dCKPYg',
    setupVideoUrl: null,
  },
  'sales-coach': {
    grokTemplateUrl: 'https://x.ai/bot/z0gkyAR1FznWTktVmoyJA',
    grokPendingEmail: false,
    claudeZipUrl:
      'https://drive.google.com/uc?export=download&id=1RVrUEnVUtKWL2m3j-CYYCTjheGaHGtSB',
    setupVideoUrl: null,
  },
  'transaction-coordinator': {
    grokTemplateUrl: 'https://x.ai/bot/kEfwTQD0xQKRxkmbcJzpC',
    grokPendingEmail: false,
    claudeZipUrl:
      'https://drive.google.com/uc?export=download&id=141GZ_HMUwsmt2d9GQmXM2m2X3ZR9kOZT',
    setupVideoUrl: null,
  },
  'listing-coordinator': {
    grokTemplateUrl: 'https://x.ai/bot/BW0EggEtC1KpMNAnIqMvb',
    grokPendingEmail: false,
    claudeZipUrl:
      'https://drive.google.com/uc?export=download&id=1_n86zpOf87WiX-m5Nu7c-1YI3-9D8bVe',
    setupVideoUrl: null,
  },
  'dotloop-document-qa': {
    grokTemplateUrl: 'https://x.ai/bot/ZmCvBOC5diM2PfqJOToOs',
    grokPendingEmail: false,
    claudeZipUrl:
      'https://drive.google.com/uc?export=download&id=1swQGwK72ZKYpReHV4Jya82er055ZaeCK',
    setupVideoUrl: null,
  },
}
