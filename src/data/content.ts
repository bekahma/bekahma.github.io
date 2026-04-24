export type SpotKind = 'spiral' | 'layers' | 'robot'
export type ReadingStatus = 'reading' | 'reread' | 'queued'

export interface Link {
  label: string
  href: string
}

export interface ResearchProject {
  id: string
  title: string
  venue: string
  year: string
  spot: SpotKind
  tag: string
  oneLiner: string
  problem: string
  contribution: string
  findings: string
  takeaway: string
  links: Link[]
}

export interface WritingEntry {
  id: string
  title: string
  date: string
  kind: string
  blurb: string
  body?: string
}

export interface ReadingItem {
  title: string
  by: string
  status: ReadingStatus
}

export interface CvEntry {
  when: string
  what: string
  where: string
  note: string
}


export const identity = {
  name: 'rebecca ma',
  tagline: 'ml researcher · nlp, fairness, interpretability',
}

export const bio = {
  paragraphs: [
    "ml researcher and engineer interested in what's actually happening inside the systems we build — from model internals to agentic systems that ship.",
    "master's student in ece (ml) at uwaterloo, wrapping up my thesis and looking for my first full-time role as a research or ml engineer.",
  ],
  previousPath:
    "previously: biomedical engineering",
}


// Research & Projects
export const research: ResearchProject[] = [
  {
    id: 'augment',
    title: 'say it another way (augment)',
    venue: 'EACL 2026',
    year: '2026',
    spot: 'spiral',
    tag: 'nlp · evaluation',
    oneLiner:
      'auditing llms with linguistically grounded paraphrases that expose systematic weaknesses unconstrained variation hides.',
    problem:
      "placeholder text",
    contribution:
      "placeholder text",
    findings:
      "placeholder text",
    takeaway:
      "placeholder text",
    links: [
      { label: 'paper', href: '#' },
      { label: 'code', href: '#' },
    ],
  },
  {
    id: 'geomate-agents',
    title: 'agentic scenario generation for ad/adas testing',
    venue: 'GEOMATE',
    year: '2026',
    spot: 'robot',
    tag: 'agents · autonomous vehicles',
    oneLiner:
      'llm agents that turn opendrive maps into openscenario test scenarios to test autonomous driving systems.',
    problem:
      "placeholder text",
    contribution:
      "placeholder text",
    findings:
      "placeholder text",
    takeaway:
      "placeholder text",
    links: [{ label: 'company', href: '#' }],
  },
  {
    id: 'dialect-interp',
    title: 'how llms represent dialect',
    venue: 'Targeting AAAI 2027',
    year: '2026',
    spot: 'layers',
    tag: 'interpretability · fairness',
    oneLiner:
      'mechanistic interpretability on dialect: discovering what features are causing prompt sensitivities.',
    problem:
      "placeholder text",
    contribution:
      "placeholder text",
    findings:
      "placeholder text",
    takeaway:
      "placeholder text",
    links: [{ label: 'notes', href: '#' }],
  },
]


// Writing
export const writing: WritingEntry[] = [
  {
    id: 'placeholder',
    title: 'coming soon',
    date: 'apr 2026',
    kind: 'essay',
    blurb:
      'yay',
    // body: `Add full post content here as a string.`,
  },
]


// Currently Reading
export const reading: ReadingItem[] = [
  { title: 'Scaling Monosemanticity', by: 'Anthropic', status: 'reading' },
  { title: 'Intermezzo', by: 'Sally Rooney', status: 'reading' },
]


export const links = {
  email: 'rebeccama1819@gmail.com',
  github: '#',
  scholar: '#',
  twitter: '#',
  linkedin: '#',
  cv: '#',
  // cvPdf: '/cv.pdf',
}
