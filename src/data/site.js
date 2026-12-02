import {
  BrainCircuit,
  Code2,
  Compass,
  Gauge,
  Palette,
  PenTool,
  Rocket,
  ShoppingBag,
  Smartphone,
} from 'lucide-react'

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
]

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com', icon: 'github' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { label: 'Dribbble', href: 'https://dribbble.com', icon: 'dribbble' },
  { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
]

export const STATS = [
  { value: 58, suffix: '+', label: 'Products launched' },
  { value: 9, suffix: 'yrs', label: 'Crafting for the web' },
  { value: 14, suffix: '', label: 'Design awards' },
  { value: 98, suffix: '%', label: 'Client retention' },
]

export const SERVICES = [
  {
    icon: Code2,
    title: 'Web Development',
    description:
      'Blazing-fast websites and web apps engineered on React and Next.js — scalable, accessible and built to convert.',
    tags: ['React', 'Next.js', 'Node.js'],
  },
  {
    icon: Palette,
    title: 'UI / UX Design',
    description:
      'Interfaces that feel obvious before you think about them. Research, prototyping and design systems that scale.',
    tags: ['Figma', 'Design systems', 'UX research'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description:
      'Native-quality iOS and Android products from one clean codebase, with motion and detail that feel handmade.',
    tags: ['React Native', 'Expo', 'Swift'],
  },
  {
    icon: ShoppingBag,
    title: 'E-Commerce',
    description:
      'Headless storefronts and Shopify experiences that load instantly, look editorial and turn browsers into buyers.',
    tags: ['Shopify', 'Headless', 'Stripe'],
  },
  {
    icon: BrainCircuit,
    title: 'AI Integrations',
    description:
      'Practical AI woven into your product — copilots, smart search and automation that saves your team real hours.',
    tags: ['OpenAI', 'RAG', 'Automation'],
  },
  {
    icon: Gauge,
    title: 'Performance & SEO',
    description:
      'Core Web Vitals, technical SEO and analytics tuned until every page scores green and ranks where it should.',
    tags: ['Core Web Vitals', 'SEO', 'Analytics'],
  },
]

export const PROJECTS = [
  {
    id: 'nova',
    title: 'Nova Finance',
    subtitle: 'A calmer way to manage money at scale.',
    category: 'Web App',
    year: '2026',
    image: '/images/project-1.jpg',
    tags: ['React', 'Node.js', 'D3.js'],
    featured: true,
    summary:
      'Nova’s legacy dashboard was slow, fragmented and hard to love. We rebuilt it as a real-time financial cockpit that makes complex money feel simple — instant insights, a modular design system and sub-second navigation.',
    results: [
      ['3.1×', 'faster page loads'],
      ['64%', 'lift in conversion'],
      ['4.9', 'app store rating'],
    ],
    deliverables: ['Product strategy', 'UX & UI design', 'React engineering'],
  },
  {
    id: 'atelier',
    title: 'Atelier Noor',
    subtitle: 'Editorial commerce for a modern fashion house.',
    category: 'E-Commerce',
    year: '2025',
    image: '/images/project-2.jpg',
    tags: ['Next.js', 'Shopify', 'Motion'],
    summary:
      'A modern fashion house needed a digital flagship as considered as its tailoring. We designed an editorial, motion-led storefront on a headless Shopify build that loads instantly and lets the clothes do the talking.',
    results: [
      ['+142%', 'online revenue'],
      ['0.8s', 'largest paint'],
      ['38%', 'higher order value'],
    ],
    deliverables: ['Art direction', 'Headless commerce', 'Next.js build'],
  },
  {
    id: 'ledgerly',
    title: 'Ledgerly AI',
    subtitle: 'An AI copilot that reads your books.',
    category: 'SaaS',
    year: '2026',
    image: '/images/project-3.jpg',
    tags: ['React', 'OpenAI', 'Supabase'],
    summary:
      'Ledgerly had a powerful AI finance engine and a product that was hard to explain. We shaped the story, designed the copilot experience and shipped a polished SaaS platform in twelve weeks.',
    results: [
      ['12 wks', 'idea to launch'],
      ['2.4×', 'activation rate'],
      ['$1.2M', 'seed raised'],
    ],
    deliverables: ['Brand story', 'AI product design', 'Full-stack build'],
  },
  {
    id: 'pulsefit',
    title: 'PulseFit',
    subtitle: 'Training plans that adapt to your day.',
    category: 'Mobile',
    year: '2025',
    image: '/images/project-4.jpg',
    tags: ['React Native', 'Expo', 'Firebase'],
    summary:
      'PulseFit wanted training to feel less like admin and more like momentum. We designed and built a mobile experience with adaptive plans, beautiful progress visuals and a streak system that keeps people moving.',
    results: [
      ['4.8★', 'average rating'],
      ['+71%', 'weekly retention'],
      ['120k', 'downloads'],
    ],
    deliverables: ['Product design', 'React Native app', 'Motion system'],
  },
]

export const WORK_FILTERS = ['All', 'Web App', 'E-Commerce', 'SaaS', 'Mobile']

export const PROCESS = [
  {
    icon: Compass,
    step: '01',
    title: 'Discover',
    description:
      'A focused strategy sprint to map your users, goals and constraints — before a single pixel is drawn.',
    items: ['Stakeholder workshop', 'Product audit', 'Roadmap'],
  },
  {
    icon: PenTool,
    step: '02',
    title: 'Design',
    description:
      'Wireframes become a polished design system, prototyped and user-tested until it feels effortless.',
    items: ['Interactive prototype', 'Design system', 'UX testing'],
  },
  {
    icon: Code2,
    step: '03',
    title: 'Build',
    description:
      'Senior engineers ship clean, scalable code in weekly sprints, with demos you can click every Friday.',
    items: ['Weekly demos', 'QA & accessibility', 'Staging'],
  },
  {
    icon: Rocket,
    step: '04',
    title: 'Launch & scale',
    description:
      'We deploy, measure and iterate. Your product goes live fast — then keeps getting better every month.',
    items: ['Zero-drama launch', 'Analytics', 'Ongoing support'],
  },
]

export const TEAM = [
  {
    name: 'Sofia Marlow',
    role: 'Founder & Creative Director',
    image: '/images/team-1.jpg',
    bio: 'Sets the vision. Obsessed with the last 5% of detail.',
    socials: [
      { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
      { label: 'Dribbble', href: 'https://dribbble.com', icon: 'dribbble' },
    ],
  },
  {
    name: 'Kenji Sato',
    role: 'Lead Engineer',
    image: '/images/team-2.jpg',
    bio: 'Turns ambitious ideas into fast, resilient architecture.',
    socials: [
      { label: 'GitHub', href: 'https://github.com', icon: 'github' },
      { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    ],
  },
  {
    name: 'Zuri Bennett',
    role: 'Head of Design',
    image: '/images/team-3.jpg',
    bio: 'Makes complex products feel human and unmistakably yours.',
    socials: [
      { label: 'Dribbble', href: 'https://dribbble.com', icon: 'dribbble' },
      { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
    ],
  },
  {
    name: 'Mateo Alvarez',
    role: 'Full-Stack Lead',
    image: '/images/team-4.jpg',
    bio: 'Ships features end-to-end without sacrificing sleep or quality.',
    socials: [
      { label: 'GitHub', href: 'https://github.com', icon: 'github' },
      { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    ],
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'They rebuilt our entire platform in ten weeks. Conversion is up 64%, load times are under a second, and our team finally loves the product.',
    name: 'Elena Voss',
    role: 'VP Product',
    company: 'Nova Finance',
    initials: 'EV',
    rating: 5,
  },
  {
    quote:
      'The rare studio that designs beautifully *and* engineers properly. Every sprint ended with something real we could click, test and ship.',
    name: 'Daniel Okafor',
    role: 'Founder',
    company: 'Atelier Noor',
    initials: 'DO',
    rating: 5,
  },
  {
    quote:
      'They took an idea on a whiteboard and turned it into an AI product our customers describe as magic. Clear process, zero drama, exceptional craft.',
    name: 'Mira Chen',
    role: 'CEO',
    company: 'Ledgerly',
    initials: 'MC',
    rating: 5,
  },
]

export const MARQUEE_ITEMS = [
  'React',
  'Next.js',
  'TypeScript',
  'Framer Motion',
  'Tailwind CSS',
  'Node.js',
  'Figma',
  'Shopify',
  'React Native',
  'OpenAI',
  'PostgreSQL',
  'Vercel',
]

export const CONTACT_DETAILS = [
  {
    icon: 'mail',
    label: 'Email us',
    value: 'hello@techwebdeveloper.studio',
    href: 'mailto:hello@techwebdeveloper.studio',
  },
  {
    icon: 'phone',
    label: 'Call us',
    value: '+1 (415) 555-0132',
    href: 'tel:+14155550132',
  },
  {
    icon: 'pin',
    label: 'Where we work',
    value: 'Remote-first · Worldwide',
    href: null,
  },
]
