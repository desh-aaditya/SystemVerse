import type { Book, BookCategory } from '../../types';

export const bookCategories: ReadonlyArray<'All' | BookCategory> = [
  'All',
  'Distributed Systems',
  'Interview Prep',
  'Software Architecture',
  'Databases',
  'Microservices',
  'Reliability & SRE',
];

export const recommendedBooks: Book[] = [
  {
    id: 'ddia',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    category: 'Distributed Systems',
    description:
      'An essential guide to the principles behind reliable, scalable, and maintainable data systems, storage engines, replication, and consensus.',
    difficulty: 'Advanced',
    year: 2017,
    accent: 'primary',
    code: 'BK-01',
    editionNote: 'Core Reference',
  },
  {
    id: 'sdi-vol-1',
    title: 'System Design Interview Volume 1',
    author: 'Alex Xu',
    category: 'Interview Prep',
    description:
      'A clear, step-by-step framework covering foundational system design problems such as rate limiters, consistent hashing, and news feeds.',
    difficulty: 'Beginner',
    year: 2020,
    accent: 'secondary',
    code: 'BK-02',
    editionNote: 'An Insider’s Guide',
  },
  {
    id: 'sdi-vol-2',
    title: 'System Design Interview Volume 2',
    author: 'Alex Xu',
    category: 'Interview Prep',
    description:
      'Builds on Volume 1 with deeper architectures including proximity services, distributed email, payment systems, and digital wallets.',
    difficulty: 'Intermediate',
    year: 2022,
    accent: 'secondary',
    code: 'BK-03',
    editionNote: 'Deep Dives',
  },
  {
    id: 'understanding-distributed-systems',
    title: 'Understanding Distributed Systems',
    author: 'Roberto Vitillo',
    category: 'Distributed Systems',
    description:
      'Bridges academic theory and day-to-day backend engineering with concise explanations of communication, coordination, and resiliency.',
    difficulty: 'Intermediate',
    year: 2021,
    accent: 'primary',
    code: 'BK-04',
  },
  {
    id: 'fundamentals-software-architecture',
    title: 'Fundamentals of Software Architecture',
    author: 'Mark Richards and Neal Ford',
    category: 'Software Architecture',
    description:
      'Explores architectural styles, modularity metrics, trade-off analysis, and the engineering practices that guide long-lived systems.',
    difficulty: 'Intermediate',
    year: 2020,
    accent: 'highlight',
    code: 'BK-05',
  },
  {
    id: 'database-internals',
    title: 'Database Internals',
    author: 'Alex Petrov',
    category: 'Databases',
    description:
      'A rigorous look under the hood at B-trees, LSM-trees, storage formats, failure detectors, and consensus algorithms inside modern databases.',
    difficulty: 'Advanced',
    year: 2019,
    accent: 'primary',
    code: 'BK-06',
  },
  {
    id: 'building-microservices',
    title: 'Building Microservices',
    author: 'Sam Newman',
    category: 'Microservices',
    description:
      'Practical guidance on modeling service boundaries, API evolution, deployment pipelines, testing strategies, and organizational alignment.',
    difficulty: 'Intermediate',
    year: 2021,
    accent: 'success',
    code: 'BK-07',
    editionNote: '2nd Edition',
  },
  {
    id: 'release-it',
    title: 'Release It!',
    author: 'Michael T. Nygard',
    category: 'Reliability & SRE',
    description:
      'Battle-tested stability patterns—timeouts, circuit breakers, bulkheads, and capacity planning—for software built to survive production.',
    difficulty: 'Intermediate',
    year: 2018,
    accent: 'highlight',
    code: 'BK-08',
    editionNote: '2nd Edition',
  },
  {
    id: 'sre-google',
    title: 'Site Reliability Engineering',
    author: 'Google',
    category: 'Reliability & SRE',
    description:
      'How Google teams operate massive production services using error budgets, SLOs, automation, incident response, and blameless postmortems.',
    difficulty: 'Advanced',
    year: 2016,
    accent: 'success',
    code: 'BK-09',
  },
];
