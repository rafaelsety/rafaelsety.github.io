const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const SITE = {
  name: 'Rafael Setyadin',
  location: 'Bogor, Indonesia',
  tagline:
    'I work on servers, containers, and backend systems — and draw characters on the side.',
  nav: [
    { label: 'Projects', href: '#projects' },
    { label: 'Background', href: '#background' },
    { label: 'Doodles', href: '#doodles' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const HERO_STICKERS = [
  {
    id: 'top',
    src: asset('assets/stickers/cluster-top.webp'),
    slot: 'top-right',
  },
  {
    id: 'left',
    src: asset('assets/stickers/cluster-left.webp'),
    slot: 'bottom-left',
  },
  {
    id: 'right',
    src: asset('assets/stickers/cluster-right.webp'),
    slot: 'bottom-right',
  },
];

export const HERO_LOOP_VIDEO = asset('assets/doodles/loop-accent.mp4');

export const PROJECTS = [
  {
    id: 'server-migration',
    title: 'Legacy Server Modernization',
    kind: 'Infrastructure',
    summary:
      'Moved legacy PHP workloads from CentOS 7 into containerized Ubuntu 24.04 services with Traefik and FrankenPHP.',
    stack: ['Docker', 'Traefik', 'FrankenPHP', 'Ubuntu'],
  },
  {
    id: 'ha-postgres',
    title: 'HA PostgreSQL Cluster',
    kind: 'Infrastructure',
    summary:
      'Set up replicated PostgreSQL with automated failover and query log monitoring for a public monitoring platform.',
    stack: ['PostgreSQL', 'Patroni', 'HAProxy', 'etcd'],
  },
  {
    id: 'multi-server-stack',
    title: 'Multi-Server Production Stack',
    kind: 'Infrastructure',
    summary:
      'Configured a 6-server deployment with load balancing, object storage, Grafana dashboards, and SSL hardening.',
    stack: ['HAProxy', 'Nginx', 'Grafana', 'Docker'],
  },
  {
    id: 'smart-parking',
    title: 'QR Smart Parking Prototype',
    kind: 'Backend',
    summary:
      'Built a QR-based parking prototype pairing a Cloud Run OCR plate detector with Midtrans payment callbacks.',
    stack: ['Node.js', 'GCP Cloud Run', 'MySQL', 'Midtrans'],
  },
  {
    id: 'mlgc-submission',
    title: 'MLGC Prediction API',
    kind: 'GitHub',
    summary:
      'Cloud-deployed machine learning prediction service built as a Google Cloud coursework project.',
    stack: ['JavaScript', 'GCP', 'REST API'],
    repoUrl: 'https://github.com/rafaelsety/mlgc-submission',
  },
  {
    id: 'bookself-api',
    title: 'Bookshelf API',
    kind: 'GitHub',
    summary:
      'Clean Node.js REST API for book records with request validation and filterable query endpoints.',
    stack: ['Node.js', 'JavaScript', 'REST API'],
    repoUrl: 'https://github.com/rafaelsety/bookself-api',
  },
  {
    id: 'loket-tiket',
    title: 'Loket Tiket',
    kind: 'GitHub',
    summary:
      'Lightweight Python ticket ordering flow written for simple counter operations.',
    stack: ['Python'],
    repoUrl: 'https://github.com/rafaelsety/loket-tiket',
  },
];

export const ROLES = [
  {
    org: 'BraindevsID',
    role: 'Software Engineering Intern (DevOps / SRE)',
    period: 'Dec 2025 – Present',
  },
  {
    org: 'PT. Solera Crypto Network',
    role: 'DevOps Engineer',
    period: 'Apr 2025 – Dec 2025',
  },
  {
    org: 'Braincore.id',
    role: 'Back-end Developer Intern',
    period: 'Aug 2024 – Dec 2024',
  },
  {
    org: 'Bangkit Academy',
    role: 'Cloud Computing Cohort',
    period: 'Feb 2024 – Jul 2024',
  },
];

export const TOOLS = [
  'Docker',
  'Linux',
  'Google Cloud',
  'Nginx / Traefik',
  'HAProxy',
  'PostgreSQL',
  'Node.js',
  'PHP / Laravel',
  'Bash',
  'GitHub Actions',
];

export const DOODLES = [
  {
    id: 'loop-orange',
    type: 'video',
    src: asset('assets/doodles/loop-orange.mp4'),
    alt: 'Short hand-drawn character animation loop',
    tilt: -2,
  },
  {
    id: 'oc-1',
    type: 'image',
    src: asset('assets/doodles/doodle-oc-1.webp'),
    alt: 'Hand-drawn original character sketch',
    tilt: 1.5,
  },
  {
    id: 'duo-right',
    type: 'sticker',
    src: asset('assets/stickers/cluster-duo-right.webp'),
    alt: 'Die-cut character sticker duo',
    tilt: -1.2,
  },
  {
    id: 'loop-accent',
    type: 'video',
    src: asset('assets/doodles/loop-accent.mp4'),
    alt: 'Short FlipaClip hand-drawn animation loop',
    tilt: 2,
  },
  {
    id: 'oc-2',
    type: 'image',
    src: asset('assets/doodles/doodle-oc-2.webp'),
    alt: 'Monochrome hand-drawn character portrait',
    tilt: -1.5,
  },
  {
    id: 'sr-1',
    type: 'image',
    src: asset('assets/doodles/doodle-sr-1.webp'),
    alt: 'Digital character painting study',
    tilt: 1.2,
  },
];

export const CONTACT = {
  note: 'Always happy to talk about infrastructure, backend work, or sketching.',
  email: 'rflqwerty06@gmail.com',
  github: 'https://github.com/rafaelsety',
  linkedin: 'https://www.linkedin.com/in/rafaelsetyadin',
  avatarSticker: asset('assets/stickers/avatar-smile.webp'),
};

