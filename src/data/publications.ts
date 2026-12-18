import type { GraphicTheme } from './types';

export interface PublicationLink {
  label: string;
  href: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: string;
  coFirst?: boolean;
  theme: GraphicTheme;
  category: string;
  /** Optional custom figure path under public/ (e.g. 'images/projects/nt.png') to override the SVG graphic */
  image?: string;
  summary: string;
  links: PublicationLink[];
}

export const publications: Publication[] = [
  {
    id: 'evolution-3d-genome',
    title: 'Evolution of 3D Genome Organization: Mechanisms, Regulation, and Comparative Genomics',
    authors: ['Yang Zhang', 'Evan Trop', 'Jian Ma'],
    venue: 'Annual Review of Animal Biosciences',
    year: '2026',
    theme: 'genome-3d',
    category: '3D Genome · Review',
    summary:
      'This review synthesizes how three-dimensional nuclear architecture—from chromosome territories and A/B compartments to topologically associating domains—diversifies across animal lineages. We examine the sequence-level and molecular determinants underlying genome folding, including SMC complexes, CTCF and alternative insulators, repetitive elements, and large-scale chromosomal rearrangements. Beyond structural variation, we discuss how rewiring of 3D chromatin interactions shapes gene regulatory programs, phenotypic divergence, and speciation. Finally, we outline emerging computational paradigms—including phylogeny-aware models, sequence-to-contact predictors, and multimodal foundation models—for uncovering conserved and lineage-specific principles of genome organization.',
    links: [
      {
        label: 'Paper',
        href: 'https://doi.org/10.1146/annurev-animal-031325-044117',
      },
    ],
  },
  {
    id: 'heimdall',
    title: 'Heimdall: A Modular Framework for Tokenization in Single-Cell Foundation Models',
    authors: [
      'Ellie Haber*',
      'Shahul Alam*',
      'Nicholas Ho*',
      'Renming Liu',
      'Evan Trop',
      'Shaoheng Liang',
      'Muyu Yang',
      'Spencer Krieger',
      'Jian Ma',
    ],
    venue: 'Cell Genomics',
    year: '2026',
    theme: 'single-cell',
    category: 'Single-Cell · Foundation Models',
    summary:
      'Single-cell foundation models rely on diverse, often heuristic strategies to convert transcriptomic profiles into model tokens, making it difficult to isolate which design choices drive generalization. Heimdall introduces a unified, modular framework that decomposes single-cell tokenization into interchangeable components for gene identity encoding, expression encoding, and cell-sentence construction. By benchmarking existing and recombined tokenizers on a standardized transformer backbone, we find that tokenization choices have modest impact in-distribution but become decisive under distribution shifts such as cross-tissue, cross-species, and perturbation tasks. This systematic dissection provides open-source tooling and design principles for building more transferable single-cell foundation models.',
    links: [
      {
        label: 'Paper',
        href: 'https://www.cell.com/cell-genomics/fulltext/S2666-979X(26)00320-4',
      },
      {
        label: 'Code',
        href: 'https://github.com/ma-compbio-lab/Heimdall',
      },
    ],
  },
  {
    id: 'nucleotide-transformer',
    title: 'The Nucleotide Transformer: Building and Evaluating Robust Foundation Models for Human Genomics',
    authors: [
      'Hugo Dalla-Torre',
      'Liam Gonzalez',
      'Javier Mendoza-Revilla',
      'Nicolas Lopez Carranza',
      'Adam Henryk Grzywaczewski',
      'Francesco Oteri',
      'Christian Dallago',
      'Evan Trop',
      'Bernardo P de Almeida',
      'Hassan Sirelkhatim',
      'Guillaume Richard',
      'Marcin Skwark',
      'Karim Beguir',
      'Marie Lopez',
      'Thomas Pierrot',
    ],
    venue: 'Nature Methods',
    year: '2025',
    theme: 'nucleotide-transformer',
    category: 'Human Genomics · Foundation Models',
    summary:
      'Predicting molecular phenotypes directly from DNA sequence has historically been constrained by scarce labeled data and limited cross-task transferability. We developed the Nucleotide Transformer, a family of genomic language models scaling from 50 million to 2.5 billion parameters pre-trained across 3,202 diverse human genomes and 850 multi-species genomes. Without explicit supervision, the models learn context-rich sequence representations whose attention maps attend to functional regulatory elements and enable strong low-data fine-tuning and zero-shot genetic variant prioritization. Alongside the models, we released open-source weights, evaluation benchmarks, and tooling to support community research in genomic foundation modeling.',
    links: [
      {
        label: 'Paper',
        href: 'https://doi.org/10.1038/s41592-024-02523-z',
      },
      {
        label: 'Code',
        href: 'https://github.com/instadeepai/nucleotide-transformer',
      },
      {
        label: 'Models',
        href: 'https://huggingface.co/InstaDeepAI',
      },
    ],
  },
  {
    id: 'agront',
    title: 'A Foundational Large Language Model for Edible Plant Genomes',
    authors: [
      'Javier Mendoza-Revilla*',
      'Evan Trop*',
      'Liam Gonzalez',
      'Maša Roller',
      'Hugo Dalla-Torre',
      'Bernardo P de Almeida',
      'Guillaume Richard',
      'Jonathan Caton',
      'Nicolas Lopez Carranza',
      'Marcin Skwark',
      'Alex Laterre',
      'Karim Beguir',
      'Thomas Pierrot',
      'Marie Lopez',
    ],
    venue: 'Communications Biology',
    year: '2024',
    theme: 'plant-genomics',
    category: 'Plant Genomics · Foundation Model',
    summary:
      'Although crop genomics is central to sustainable agriculture, foundation models for non-human and plant genomes have lagged behind human-focused counterparts. We introduced AgroNT, a one-billion-parameter genomic language model pre-trained on reference genomes from 48 plant species with an emphasis on edible crops. AgroNT achieves state-of-the-art performance across regulatory annotation, promoter and terminator strength, tissue-specific gene expression, and functional variant prioritization, and enables a large-scale in silico mutagenesis study of over 10 million variants in cassava. We also released the Plants Genomic Benchmark (PGB) and pre-trained weights to establish a standardized foundation for deep learning in plant genomics.',
    links: [
      {
        label: 'Paper',
        href: 'https://doi.org/10.1038/s42003-024-06465-2',
      },
      {
        label: 'Model',
        href: 'https://huggingface.co/InstaDeepAI/agro-nucleotide-transformer-1b',
      },
    ],
  },
  {
    id: 'glms-protein-tasks',
    title: 'Are Genomic Language Models All You Need? Exploring Genomic Language Models on Protein Downstream Tasks',
    authors: [
      'Sam Boshar',
      'Evan Trop',
      'Bernardo P de Almeida',
      'Liviu Copoiu',
      'Thomas Pierrot',
    ],
    venue: 'Bioinformatics',
    year: '2024',
    theme: 'dna-protein',
    category: 'Proteomics · Foundation Model Evaluation',
    summary:
      'Biological language models have largely diverged into DNA-trained genomic models and amino-acid-trained protein models, leaving open whether genomic models can directly compete on protein tasks. We curated five benchmark datasets pairing proteins with their true coding DNA sequences to evaluate genomic and proteomic language models side by side. Our experiments show that genomic language models can match or outperform dedicated protein language models on several tasks, and that joint genomic-proteomic modeling improves performance further by combining complementary signals. We also demonstrate that aligning DNA tokenization with biological codon structure via a 3-mer Nucleotide Transformer substantially improves protein downstream accuracy while preserving strong genomic performance.',
    links: [
      {
        label: 'Paper',
        href: 'https://doi.org/10.1093/bioinformatics/btae529',
      },
      {
        label: 'Code',
        href: 'https://github.com/instadeepai/nucleotide-transformer',
      },
    ],
  },
  {
    id: 'genomics-lrb',
    title: 'Advancing DNA Language Models: The Genomics Long-Range Benchmark',
    authors: [
      'Chia Hsiang Kao*',
      'Evan Trop*',
      'McKinley Polen',
      'Yair Schiff',
      'Bernardo P de Almeida',
      'Aaron Gokaslan',
      'Thomas Pierrot',
      'Volodymyr Kuleshov',
    ],
    venue: 'ICLR MLGenX',
    year: '2024',
    theme: 'long-range',
    category: 'Long-Range DNA · Benchmark',
    summary:
      'Early evaluations of DNA language models centered on short-range classification tasks that fail to reflect the kilobase- to megabase-scale dependencies governing human gene regulation. We introduced the Genomics Long-Range Benchmark, a biologically grounded suite spanning variant effect prediction, gene expression, and regulatory element modeling across extended sequence contexts. Benchmarking leading DNA language models revealed strong performance on local annotation tasks alongside substantial headroom on long-range gene expression and variant interpretation. To bridge this gap, we systematically studied fine-tuning recipes and context-length extension strategies, providing a shared evaluation standard for next-generation long-context genomic architectures.',
    links: [
      // Add your preferred OpenReview paper URL here if desired:
      // { label: 'Paper', href: 'https://openreview.net/forum?id=...' },
      {
        label: 'Benchmark',
        href: 'https://huggingface.co/datasets/InstaDeepAI/genomics-long-range-benchmark',
      },
      {
        label: 'Viz Tool',
        href: 'https://github.com/kuleshov-group/genomics-lrb-viztool',
      },
    ],
  },
];
