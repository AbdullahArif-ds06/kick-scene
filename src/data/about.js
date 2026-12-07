/**
 * ABOUT PAGE CONTENT — edit text, team members and photos here.
 * The components in src/components/about/ just display this data.
 */
const unsplash = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=75`

// Photos for the About page. Swap for your own: '/images/about-hero.jpg' etc.
export const aboutImages = {
  hero: unsplash('photo-1549298916-b41d501d3772'),
  storyMain: unsplash('photo-1460353581641-37baddab0fa2'),
  storySmall: unsplash('photo-1491553895911-0055eca6402d'),
  mission: unsplash('photo-1515955656352-a1fa3ffcd111'),
  cta: unsplash('photo-1556906781-9a412961c28c'),
}

export const story = [
  'KICK SCENE started with four university friends at COMSATS University Islamabad. We shared an interest in sneakers, streetwear and the idea of building something of our own.',
  'We noticed that finding stylish sneakers at affordable prices wasn’t always easy. That’s when the idea of KICK SCENE came to life.',
  'What started as a simple idea between friends became a mission to bring unique and affordable kicks to sneaker lovers.',
]
export const storyQuote = 'We’re not just selling shoes. We’re building a scene around personal style, creativity and individuality.'

// icon names match exports in src/components/ui/Icons.jsx
export const missionPoints = [
  { icon: 'tag', title: 'Affordable sneaker fashion', text: 'Great pairs at student-friendly prices.' },
  { icon: 'shield', title: 'Quality-checked footwear', text: 'Every pair inspected and honestly rated.' },
  { icon: 'spark', title: 'Unique sneaker finds', text: 'Styles you won’t see on every corner.' },
  { icon: 'heart', title: 'Customer satisfaction', text: 'Real people answering on WhatsApp, start to finish.' },
]

export const reasons = [
  { title: 'Style should be accessible', text: 'Everyone deserves to express their personality through fashion without overspending.' },
  { title: 'Every pair has a story', text: 'We believe pre-loved sneakers deserve another chance to be part of someone’s style.' },
  { title: 'Built on passion', text: 'We started as four friends with an idea and a shared passion for sneakers.' },
]

/**
 * TEAM — replace the placeholders with your real details.
 * photo: leave '' to show the styled placeholder, or add '/images/founder-1.jpg'
 */
export const team = [
  { name: 'Founder 01', role: 'Role / Title', intro: 'A short line about this founder — what they do at KICK SCENE and their favourite pair.', photo: '' },
  { name: 'Founder 02', role: 'Role / Title', intro: 'A short line about this founder — what they do at KICK SCENE and their favourite pair.', photo: '' },
  { name: 'Founder 03', role: 'Role / Title', intro: 'A short line about this founder — what they do at KICK SCENE and their favourite pair.', photo: '' },
  { name: 'Founder 04', role: 'Role / Title', intro: 'A short line about this founder — what they do at KICK SCENE and their favourite pair.', photo: '' },
]

export const values = [
  { title: 'Authenticity', text: 'Be genuine in everything we do.' },
  { title: 'Quality', text: 'Every pair deserves attention and inspection.' },
  { title: 'Affordability', text: 'Great style should be accessible.' },
  { title: 'Community', text: 'Building a community of sneaker lovers.' },
]
