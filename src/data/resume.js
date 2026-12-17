export const WHATSAPP_NUMBER = '919075752505'
export const WHATSAPP_DISPLAY = '+91 90757 52505'

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
}

export const PROFILE = {
  brand: 'Needa.',
  fullName: 'Needa V. Borkar',
  eyebrow: 'MEDIA & COMMUNICATION · INFLUENCER MARKETING',
  headlineTop: 'I Craft',
  headlineAccent: 'Stories & Brands',
  headlineBottom: 'That Connect.',
  subtitle:
    'Creative and results-driven Media & Communication graduate with hands-on experience in influencer marketing, content creation, scriptwriting, and media production.',
  location: 'Saoner & Pune, Maharashtra',
  email: 'needaborkar200415@gmail.com',
  resumePhone: '+91 8010117302',
  whatsappDisplay: WHATSAPP_DISPLAY,
  linkedin: 'https://www.linkedin.com/in/needa-borkar-27b648362',
  instagram: 'https://www.instagram.com/needa__15',
  showreel: 'https://youtu.be/rSY-oesAe7A',
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Marathi', level: 'Fluent' },
    { name: 'Hindi', level: 'Fluent' },
  ],
  softSkills: [
    'Leadership',
    'Time Management',
    'Communication',
    'Critical Thinking',
    'Problem Solving',
  ],
  technicalSkills: [
    'Influencer Marketing',
    'Content Creation & Strategy',
    'Scriptwriting',
    'Video Editing',
    'Digital Marketing',
    'Media Production',
  ],
}

export const HERO_PILLS = [
  { label: 'Influencer Marketing', variant: 'dark' },
  { label: 'Video Editing', variant: 'orange' },
  { label: 'Scriptwriting', variant: 'cream' },
  { label: 'Media Production', variant: 'dark' },
  { label: 'Content Strategy', variant: 'orange' },
]

export const MARQUEE_ITEMS = [
  'Influencer Marketing',
  'Content Creation',
  'Short-Form Video',
  'Scriptwriting',
  'Media Production',
  'Brand Storytelling',
]

export const SERVICES = [
  {
    id: 'influencer-marketing',
    num: '01.',
    title: 'Influencer Marketing',
    tags: [
      'Creator Discovery',
      'Creator Onboarding',
      'Campaign Management',
      'Brand Alignment',
    ],
    description:
      'Planning and executing influencer marketing campaigns by identifying, onboarding, and managing creators aligned with brand objectives and timelines.',
  },
  {
    id: 'content-strategy',
    num: '02.',
    title: 'Content Creation & Strategy',
    tags: [
      'Short-Form Video',
      'On-Camera Presenting',
      'Brand Channels',
      'Audience Engagement',
    ],
    description:
      'Creating and editing short-form video content for official brand channels and representing brands on-camera to demonstrate product features and build credibility.',
  },
  {
    id: 'scriptwriting',
    num: '03.',
    title: 'Scriptwriting & Creative Direction',
    tags: [
      'Strategic Scripts',
      'Documentary Writing',
      'Creator Collaboration',
      'Visual Storytelling',
    ],
    description:
      'Collaborating with influencers and production teams to develop authentic, high-performing scripts and creative direction from concept to final cut.',
  },
  {
    id: 'media-production',
    num: '04.',
    title: 'Media & Film Production',
    tags: [
      'Budgeting & Scheduling',
      'Crew Supervision (10–20+)',
      'Production Flow',
      'Post-Production',
    ],
    description:
      'Managing budgeting, scheduling, team dynamics, and end-to-end production flow for documentaries and short films with crews of 10 to 20+ members.',
  },
  {
    id: 'digital-marketing',
    num: '05.',
    title: 'Video Editing & Digital Presence',
    tags: [
      'Reels & Promo Edits',
      'Insight-Driven Content',
      'Cross-Team Delivery',
      'Campaign Reporting',
    ],
    description:
      'Strengthening brand digital presence through consistent, insight-driven video edits and tight coordination across marketing and creative teams.',
  },
]

export const EXPERIENCE = [
  {
    role: 'Influencer Marketing Intern',
    org: 'Foto Owl.ai',
    location: 'Pune',
    period: 'Oct 2025 – Present',
    bullets: [
      'Planned and executed influencer marketing campaigns by identifying, onboarding, and managing creators aligned with brand objectives.',
      'Collaborated with influencers to develop authentic, high-performing content through strategic scriptwriting and creative direction.',
      'Created and edited short-form video content for official brand channels, ensuring strong audience engagement.',
      'Represented the brand as an on-camera creator for promotional content, demonstrating product features and enhancing credibility.',
      'Coordinated with marketing and creative teams to deliver campaigns within timelines.',
      'Strengthened Foto Owl’s digital presence through consistent, insight-driven content initiatives.',
    ],
  },
]

export const EDUCATION = [
  {
    degree: 'B.Voc in Media & Communication',
    school: 'Fergusson College, Pune – Savitribai Phule Pune University',
    period: '2022 – 2025',
    score: 'CGPA: 7.75 | SGPA: 8.40',
    note: 'Final Year Project: Directed & produced documentary “Voices from the Waste”',
  },
  {
    degree: 'HSSC',
    school: 'Saraswat Junior College, Saoner',
    period: '2020 – 2022',
    score: 'Percentage: 84.40%',
  },
  {
    degree: 'SSC',
    school: 'K. John Public School, Saoner',
    period: '2020',
    score: 'Percentage: 70.38%',
  },
]

export const PROJECTS = [
  {
    id: 'voices-from-the-waste',
    title: 'Voices From the Waste',
    subtitle: 'Documentary · Director & Writer (2025)',
    year: '2025',
    role: 'Director, Writer & Production Manager',
    crew: '10+ Person Crew',
    category: 'Documentary Film',
    summary:
      'Directed and wrote a short documentary highlighting the lives of individuals working in a garbage yard. Led a 10+ person crew and managed all aspects from script to post-production as my B.Voc Final Year Project.',
    highlights: [
      'End-to-end scriptwriting, direction, and post-production',
      'Led a 10+ member documentary crew on location',
      'B.Voc Final Year Project at Fergusson College, Pune',
    ],
    link: 'https://youtu.be/rSY-oesAe7A',
    linkLabel: 'Watch Portfolio Reel',
    theme: 'documentary',
  },
  {
    id: 'aks-short-film',
    title: 'AKS',
    subtitle: 'Short Film · Production Manager (2024)',
    year: '2024',
    role: 'Production Manager',
    crew: '15-Person Crew',
    category: 'Short Film',
    summary:
      'Managed budgeting, scheduling, and team coordination for a short film addressing domestic violence. Supervised a crew of 15 and ensured successful project completion under tight deadlines.',
    highlights: [
      'Full production budgeting & shoot scheduling',
      'Supervised a 15-member film crew',
      'Delivered on schedule under tight timelines',
    ],
    theme: 'aks',
  },
  {
    id: 'cross-connection',
    title: 'Cross Connection',
    subtitle: 'Short Film · Production Manager (2024)',
    year: '2024',
    role: 'Production Manager',
    crew: '20-Person Crew',
    category: 'Short Film',
    summary:
      'Oversaw scheduling, team dynamics, and production flow for a 20-person crew, keeping multi-department shoot days running smoothly from prep through wrap.',
    highlights: [
      'Coordinated daily shoot schedules & call sheets',
      'Managed team dynamics across a 20-person crew',
      'Maintained seamless on-set production flow',
    ],
    theme: 'cross',
  },
  {
    id: 'foto-owl-campaigns',
    title: 'Foto Owl.ai Reels',
    subtitle: 'Brand & Influencer Campaigns (2025–Present)',
    year: '2025 – Present',
    role: 'Influencer Marketing Intern',
    crew: 'Pune · Official Channels',
    category: 'Influencer & Short-Form Video',
    summary:
      'Planned and executed influencer marketing campaigns, collaborated with creators on scripts and creative direction, edited short-form reels, and appeared on-camera as a brand creator for Foto Owl.ai.',
    highlights: [
      'Creator scouting, onboarding & campaign execution',
      'Short-form video creation, editing & on-camera demos',
      'Insight-driven growth for official brand channels',
    ],
    theme: 'fotoowl',
  },
]
