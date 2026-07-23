export type Program = {
  slug: string
  chapter: string
  title: string
  age: string
  tagline: string
  description: string
  schedule: string
  image: string
  tint: string
}

export const programs: Program[] = [
  {
    slug: 'infants',
    chapter: 'Chapter One',
    title: 'Infants',
    age: '3 – 18 months',
    tagline: 'Soft beginnings',
    description:
      'A calm, nurturing haven where the youngest explorers are held, rocked and gently introduced to the world through touch, sound and warm connection.',
    schedule: 'Full day · 7:30am – 6:00pm',
    image: '/images/program-infants.png',
    tint: 'var(--blue)',
  },
  {
    slug: 'toddlers',
    chapter: 'Chapter Two',
    title: 'Toddlers',
    age: '18 months – 3 years',
    tagline: 'Curious hands',
    description:
      'A creative studio of paint, blocks and stories where growing minds test ideas, build friendships and discover the joy of doing things all by themselves.',
    schedule: 'Full & half day options',
    image: '/images/program-toddlers.png',
    tint: 'var(--peach)',
  },
  {
    slug: 'preschool',
    chapter: 'Chapter Three',
    title: 'Preschool',
    age: '3 – 5 years',
    tagline: 'Wonder outdoors',
    description:
      'Nature is the classroom. Children investigate, question and create through project work rooted in the Reggio Emilia belief that every child is capable and curious.',
    schedule: 'Full day · school-ready program',
    image: '/images/program-preschool.png',
    tint: 'var(--sage)',
  },
  {
    slug: 'flex-care',
    chapter: 'Chapter Four',
    title: 'Flex Care',
    age: 'All ages',
    tagline: 'A second home',
    description:
      'Warm, flexible care for families who need it — cozy corners, familiar faces and gentle rhythms that make every child feel completely at home.',
    schedule: 'Flexible hours to suit your family',
    image: '/images/program-flexcare.png',
    tint: 'var(--yellow)',
  },
]

export const values = [
  { title: 'Kindness', text: 'Gentle hearts and helping hands in everything we do.' },
  { title: 'Respect', text: 'Every child, family and idea is honoured and heard.' },
  { title: 'Creativity', text: 'A hundred languages to imagine, make and express.' },
  { title: 'Curiosity', text: 'Wonder is the beginning of all learning.' },
  { title: 'Community', text: 'We grow together — children, teachers and families.' },
]

export const testimonials = [
  {
    quote:
      'Shomoukh feels less like a nursery and more like a gentle extension of our home. Our daughter runs in every morning with the biggest smile.',
    name: 'Layla Hassan',
    role: 'Parent of Maya, age 3',
    image: '/images/parent-1.png',
  },
  {
    quote:
      'The care and intention behind every corner is extraordinary. You can feel how much the teachers truly see each child.',
    name: 'Omar Khalil',
    role: 'Parent of Yusuf, age 2',
    image: '/images/parent-2.png',
  },
  {
    quote:
      'We toured many nurseries. Nothing came close to the warmth, beauty and philosophy we found here. It changed everything for us.',
    name: 'Sara Nasser',
    role: 'Parent of Lina, age 4',
    image: '/images/parent-3.png',
  },
]

export const team = [
  {
    name: 'Amira Saleh',
    role: 'Founder & Director',
    image: '/images/team-1.png',
    note: 'Believes childhood is sacred and unrepeatable.',
    bio: 'With over twenty years in early years education, Amira founded Shomoukh to give children the childhood she always dreamed of — full of nature, art and unhurried wonder.',
  },
  {
    name: 'Nadia Fares',
    role: 'Lead Early Years Educator',
    image: '/images/team-2.png',
    note: 'Collects leaves, songs and small moments.',
    bio: 'Nadia designs our project-based learning, following the children\u2019s questions wherever they lead — from puddles to planets.',
  },
  {
    name: 'Karim Aziz',
    role: 'Nature & Play Guide',
    image: '/images/team-3.png',
    note: 'Happiest with muddy boots and big ideas.',
    bio: 'Karim leads our outdoor and forest sessions, helping children build courage, balance and a lifelong friendship with the natural world.',
  },
  {
    name: 'Hala Mansour',
    role: 'Atelierista (Studio Teacher)',
    image: '/images/team-4.png',
    note: 'Speaks fluent paint, clay and light.',
    bio: 'In our atelier, Hala helps children express the hundred languages of childhood through beautiful, open-ended materials.',
  },
]

export const posts = [
  {
    slug: 'hundred-languages',
    title: 'The Hundred Languages of Childhood',
    excerpt:
      'Why we believe children think, feel and understand the world in a hundred different ways — and how we make room for every one of them.',
    date: 'March 2025',
    readingTime: '6 min read',
    category: 'Philosophy',
    image: '/images/blog-featured.png',
  },
  {
    slug: 'art-of-loose-parts',
    title: 'The Quiet Art of Loose Parts Play',
    excerpt:
      'Pinecones, ribbons, stones and shells. How the simplest materials spark the deepest, most imaginative play.',
    date: 'February 2025',
    readingTime: '4 min read',
    category: 'Learning',
    image: '/images/blog-2.png',
  },
  {
    slug: 'nourishing-little-bodies',
    title: 'Nourishing Little Bodies & Minds',
    excerpt:
      'Our approach to wholesome, seasonal food and why mealtimes are one of the most important lessons of the day.',
    date: 'January 2025',
    readingTime: '5 min read',
    category: 'Wellbeing',
    image: '/images/blog-3.png',
  },
]
