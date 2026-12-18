import type { GraphicTheme } from './types';

export interface SocialLink {
  label: string;
  href?: string;
  external?: boolean;
  /** Set true for the obfuscated email copy button */
  isEmail?: boolean;
  /** Set true if the link points to a local file in /public (e.g. /cv.pdf) */
  isLocalAsset?: boolean;
}

export interface TextSegment {
  text: string;
  emphasis?: 'strong' | 'underline';
}

export interface ResearchTheme {
  label: string;
  horizon: 'current' | 'future';
  title: string;
  segments: TextSegment[];
}

export interface CurrentProject {
  title: string;
  theme: GraphicTheme;
  category: string;
  summary: string;
  summarySegments: TextSegment[];
  tags: string[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  location: string;
  detail?: string;
}

export const profile = {
  name: 'Evan Trop',
  headline: 'PhD Student, Machine Learning Department · Carnegie Mellon University',
  location: 'Pittsburgh, PA',
  emailUser: 'etrop',
  emailDomain: 'cs.cmu.edu',
  emailDisplay: 'etrop [AT] cs.cmu.edu',
  advisor: {
    name: 'Jian Ma',
    url: 'https://www.cs.cmu.edu/~jianma/',
  },
  department: {
    name: 'Machine Learning Department',
    shortName: 'CMU MLD',
    url: 'https://www.ml.cmu.edu/',
  },
  headshot: 'images/headshot.jpg',
  aboutTagline: 'ML & Computational Genomics · Pittsburgh, PA',
  aboutParagraphs: [
    'I am a 2nd-year PhD student in CMU MLD, advised by Jian Ma, building and evaluating foundation models for DNA sequence + multi-omics as well as single-cell transcriptomics.',
    'I was previously a Research Engineer at InstaDeep (Boston) developing genomic language models including Nucleotide Transformer and AgroNT.',
  ],
  links: [
    { label: 'Email', isEmail: true },
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=u3xwY0sAAAAJ&hl=en',
      external: true,
    },
    { label: 'GitHub', href: 'https://github.com/EvanTrop', external: true },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/evan-trop',
      external: true,
    },
    // Drop your resume/CV PDF at public/cv.pdf to enable the CV download link
    // { label: 'CV (PDF)', href: 'cv.pdf', isLocalAsset: true, external: true },
  ] as SocialLink[],
};

export const researchThemes: ResearchTheme[] = [
  {
    label: 'Current Focus',
    horizon: 'current',
    title: 'Multimodal & Single-Cell Genomics',
    segments: [
      { text: 'Modeling the genome across ' },
      { text: 'sequence, structure, and function', emphasis: 'underline' },
      { text: ', alongside ' },
      { text: 'single-cell', emphasis: 'strong' },
      { text: ' models.' },
    ],
  },
  {
    label: 'Future Direction',
    horizon: 'future',
    title: 'Reasoning Models + Lab Automation',
    segments: [
      { text: 'Connecting ' },
      { text: 'reasoning models to automated labs', emphasis: 'underline' },
      { text: ' to accelerate biological ' },
      { text: 'hypothesis generation', emphasis: 'strong' },
      { text: '.' },
    ],
  },
  {
    label: 'Future Direction',
    horizon: 'future',
    title: 'Synthetic Biological Data',
    segments: [
      { text: 'Leveraging ' },
      { text: 'synthetic data', emphasis: 'underline' },
      { text: ' to overcome noise and scale limits in ' },
      { text: 'biological foundation models', emphasis: 'strong' },
      { text: '.' },
    ],
  },
];

export const currentWork: CurrentProject[] = [
  {
    title: 'Multimodal Genomic Modeling',
    theme: 'multimodal-fm',
    category: 'Multimodal Genomics',
    summary:
      'Developing a multimodal model integrating sequence, structure, and function to learn adaptive representations of genomic regions across diverse biological contexts.',
    summarySegments: [
      { text: 'Developing a ' },
      { text: 'multimodal model', emphasis: 'strong' },
      { text: ' integrating ' },
      { text: 'sequence, structure, and function', emphasis: 'underline' },
      { text: ' to learn adaptive representations of genomic regions across diverse biological contexts.' },
    ],
    tags: ['Sequence', 'Structure', 'Function'],
  },
  {
    title: 'Large-Scale Genomic Syntax Across Evolution',
    theme: 'genome-evolution',
    category: 'Comparative Genomics',
    summary:
      'Modeling large-scale genome syntax across multiple species to learn conserved principles of genome organization over evolutionary timescales.',
    summarySegments: [
      { text: 'Modeling ' },
      { text: 'large-scale genome syntax across multiple species', emphasis: 'underline' },
      { text: ' to learn ' },
      { text: 'conserved principles of genome organization', emphasis: 'strong' },
      { text: ' over evolutionary timescales.' },
    ],
    tags: ['Multi-Species', 'Evolution', 'Genome Syntax'],
  },
];

export const education: TimelineEntry[] = [
  {
    period: '2025 – Present',
    role: 'PhD in Machine Learning',
    organization: 'Carnegie Mellon University',
    location: 'Pittsburgh, PA',
    detail: 'Advised by Jian Ma',
  },
  {
    period: '2022',
    role: 'MS in Computational Biology',
    organization: 'Carnegie Mellon University',
    location: 'Pittsburgh, PA',
  },
  {
    period: '2017',
    role: 'BASc in Mechanical Engineering',
    organization: 'University of British Columbia',
    location: 'Vancouver, BC',
  },
];

export const experience: TimelineEntry[] = [
  {
    period: 'Aug 2025 – Present',
    role: 'Graduate Researcher, Jian Ma Lab',
    organization: 'Carnegie Mellon University',
    location: 'Pittsburgh, PA',
  },
  {
    period: 'Sep 2022 – Jun 2024',
    role: 'Research Engineer',
    organization: 'InstaDeep',
    location: 'Boston, MA',
  },
  {
    period: 'Dec 2019 – Jan 2021',
    role: 'Mechanical Engineer',
    organization: 'Hnasko Neuroscience Lab, UC San Diego',
    location: 'San Diego, CA',
  },
  {
    period: 'Jan 2018 – Dec 2018',
    role: 'Product Engineering Intern',
    organization: 'Wazer',
    location: 'New York, NY / Shenzhen, CN',
  },
];
