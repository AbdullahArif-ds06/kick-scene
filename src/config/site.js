/**
 * SITE CONFIG — edit this one file to update contact details & links.
 * Everything (navbar, footer, WhatsApp buttons) reads from here.
 */

// WhatsApp number in international format, digits only (92 = Pakistan, no leading 0)
export const WHATSAPP_NUMBER = '923000000000'

export const CONTACT = {
  email: 'hello@kickscene.pk',
  instagram: 'https://instagram.com/kickscene',
  instagramHandle: '@kickscene',
  location: 'Islamabad, Pakistan',
}

/** Builds a WhatsApp chat link with a pre-filled message. */
export function whatsappLink(message = "Hi KICK SCENE! I'd like to order some kicks.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

/**
 * NAVIGATION
 * Right now the other pages don't exist yet, so links point to sections
 * on the homepage (the part after "#"). When you build a real page,
 * just change `to` — e.g. About Us: '/#about'  →  '/about'
 */
/**
 * Where "Explore" buttons send people. Change to '/collection'
 * once the Our Collection page is built.
 */
export const COLLECTION_LINK = '/#collection'

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/#how-it-works' },
  { label: 'Our Collection', to: '/#collection' },
  { label: 'Contact', to: '/#contact' },
]
