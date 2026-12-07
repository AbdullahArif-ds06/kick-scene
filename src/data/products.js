/**
 * DEMO INVENTORY — replace these with your real pairs.
 *
 * Fields:
 *  id        unique text, no spaces
 *  name      shoe name / colourway
 *  brand     brand name
 *  size      available size (text, e.g. 'UK 9')
 *  condition rating out of 10
 *  price     number in PKR (no commas)
 *  image     a URL, or a file you put in /public/images (e.g. '/images/aj1.jpg')
 *  tag       optional small label on the card ('Just In', 'Rare', ...)
 *  notes     optional short description shown in the details popup
 */
const unsplash = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=75`

export const products = [
  {
    id: 'aj1-mid-chicago',
    name: 'Air Jordan 1 Mid "Chicago"',
    brand: 'Jordan',
    size: 'UK 9',
    condition: 8.5,
    price: 14500,
    image: unsplash('photo-1552346154-21d32810aba3'),
    tag: 'Rare',
    notes: 'Light creasing on the toe box, original laces. Deep cleaned.',
  },
  {
    id: 'af1-07-white',
    name: "Air Force 1 '07 Triple White",
    brand: 'Nike',
    size: 'UK 8',
    condition: 9,
    price: 9500,
    image: unsplash('photo-1600269452121-4f2416e55c28'),
    tag: 'Just In',
    notes: 'Barely worn. Soles in great shape, whites restored.',
  },
  {
    id: 'nb-550-green',
    name: '550 White / Green',
    brand: 'New Balance',
    size: 'UK 7',
    condition: 8,
    price: 11000,
    image: unsplash('photo-1539185441755-769473a23570'),
    notes: 'Minor scuffs on the heel, solid structure, insoles replaced.',
  },
  {
    id: 'samba-og',
    name: 'Samba OG Black / White',
    brand: 'Adidas',
    size: 'UK 8.5',
    condition: 9,
    price: 10500,
    image: unsplash('photo-1608231387042-66d1773070a5'),
    tag: 'Trending',
    notes: 'Gum sole clean, leather conditioned. Fits true to size.',
  },
  {
    id: 'dunk-low-panda',
    name: 'Dunk Low "Panda"',
    brand: 'Nike',
    size: 'UK 9',
    condition: 8,
    price: 12000,
    image: unsplash('photo-1600185365483-26d7a4cc7519'),
    notes: 'Some creasing, no tears. Great daily-wear pair.',
  },
  {
    id: 'chuck-70-hi',
    name: 'Chuck 70 Hi Parchment',
    brand: 'Converse',
    size: 'UK 7.5',
    condition: 8.5,
    price: 6500,
    image: unsplash('photo-1607522370275-f14206abe5d3'),
    tag: 'Under 7K',
    notes: 'Canvas washed, midsole lightly yellowed (vintage look).',
  },
]

/** Formats a number as Pakistani Rupees, e.g. 14500 → "Rs 14,500" */
export const formatPKR = (amount) => `Rs ${amount.toLocaleString('en-PK')}`

// Photos used in big sections (hero, about, CTA). Swap for your own shots.
export const siteImages = {
  hero: unsplash('photo-1542291026-7eec264c27ff'),
  about: unsplash('photo-1556906781-9a412961c28c'),
  cta: unsplash('photo-1595950653106-6c9ebd614d3a'),
}
