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

export interface CurrentProject {
  title: string;
  theme: GraphicTheme;
  summary: string;
}

export interface FutureDirection {
  title: string;
  summary: string;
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
  headline: 'PhD student in Machine Learning · Carnegie Mellon University',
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
  previousWork:
    'I was previously a Research Engineer at InstaDeep (Boston) developing genomic language models including Nucleotide Transformer and AgroNT.',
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

export const currentWork: CurrentProject[] = [
  {
    title: 'Multimodal genomic modeling',
    theme: 'multimodal-fm',
    summary:
      'Integrating sequence, structure, and function in a unified model to learn adaptive representations of genomic regions across biological contexts.',
  },
  {
    title: 'Large-scale genomic syntax across evolution',
    theme: 'genome-evolution',
    summary:
      'Modeling genome syntax across species to uncover principles of genome organization conserved over evolutionary timescales.',
  },
];

export const futureDirections: FutureDirection[] = [
  {
    title: 'Reasoning models & lab automation',
    summary:
      'Connecting reasoning models to automated lab environments for experimental design and accelerated hypothesis generation.',
  },
  {
    title: 'Synthetic biological data',
    summary:
      'Leveraging synthetic data to strengthen biological foundation models when experimental measurements are noisy or limited.',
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
