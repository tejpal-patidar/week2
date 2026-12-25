/**
 * Single source of truth for brand and contact details.
 *
 * NOTE: No existing brand name, logo, phone, ABN, address, or email values
 * were found in the Week 1 scaffold. All values below are obvious
 * placeholders — replace them with your real business details before launch.
 */
export const siteConfig = {
  brandName: '[Brand Name Placeholder]',
  logo: {
    src: null,
    label: '[LOGO]',
    alt: '[Brand Name Placeholder] logo',
  },
  phone: '0000 000 000',
  abn: 'ABN 00 000 000 000 (Guildford — Placeholder)',
  address: '[Street Address Placeholder], Guildford [State/Postcode Placeholder]',
  email: 'placeholder@example.com',
}

export function formatTelHref(phone = '') {
  const trimmed = String(phone).trim()
  const hasLeadingPlus = trimmed.startsWith('+')
  const digits = trimmed.replace(/\D/g, '')
  return `tel:${hasLeadingPlus ? '+' : ''}${digits}`
}
