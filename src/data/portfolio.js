const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const SITE = {
  name: 'Rafael Setyadin',
  location: 'Bogor, Indonesia',
  tagline:
    'I am an Information Systems graduate focused on Site Reliability Engineering, DevOps, and backend development. Most of my day-to-day work revolves around keeping Linux servers steady, containerizing legacy applications with Docker, setting up reverse proxies and automated deployments, and building practical APIs with Node.js and PHP.',
  nav: [
    { id: 'home', label: 'Home', href: '#top' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'background', label: 'Background', href: '#background' },
    { id: 'tools', label: 'Tools', href: '#tools' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
};

export const HERO_STICKERS = [
  {
    id: 'top',
    src: asset('assets/stickers/cluster-top.webp'),
    slot: 'top-left',
  },
  {
    id: 'right',
    src: asset('assets/stickers/cluster-right.webp'),
    slot: 'top-right',
  },
  {
    id: 'left',
    src: asset('assets/stickers/cluster-left.webp'),
    slot: 'mid-left',
  },
  {
    id: 'ref-5',
    src: asset('assets/stickers/sticker-ref-5.webp'),
    slot: 'bottom-center',
  },
  {
    id: 'ref-6',
    src: asset('assets/stickers/sticker-ref-6.webp'),
    slot: 'bottom-right',
  },
];

export const PROJECTS = [
  {
    id: 'server-migration',
    title: 'Legacy Server Modernization',
    kind: 'Infrastructure',
    summary:
      'Migrated legacy PHP workloads from CentOS 7 into containerized Ubuntu 24.04 services with Docker, Traefik, and FrankenPHP, alongside isolated MySQL sync containers for cut-over.',
    stack: ['Docker', 'Traefik', 'FrankenPHP', 'Ubuntu'],
  },
  {
    id: 'ha-postgres',
    title: 'HA PostgreSQL Cluster',
    kind: 'Infrastructure',
    summary:
      'Set up a replicated PostgreSQL cluster using Patroni, etcd, pgpool-II, and HAProxy for automated failover, with ongoing query log checks to reduce queue bottlenecks.',
    stack: ['PostgreSQL', 'Patroni', 'HAProxy', 'etcd'],
  },
  {
    id: 'multi-server-stack',
    title: 'Multi-Server Production Stack',
    kind: 'Infrastructure',
    summary:
      'Configured a 6-server production environment combining HAProxy load balancing, Nginx, S3-compatible object storage, Grafana monitoring, and post-pentest SSL hardening.',
    stack: ['HAProxy', 'Nginx', 'Grafana', 'Docker'],
  },
  {
    id: 'vps-automation',
    title: 'VPS Deployment & Backup Automation',
    kind: 'Infrastructure',
    summary:
      'Dockerized full-stack Next.js and Express.js apps behind Nginx on hardened Ubuntu VPS instances, set up CI/CD release pipelines, and automated daily database backups via Bash and cron.',
    stack: ['Docker', 'Nginx', 'Bash', 'CI/CD'],
  },
  {
    id: 'smart-parking',
    title: 'QR Smart Parking Automation',
    kind: 'GitHub · Backend',
    summary:
      'Built a QR-based parking automation prototype linking a Node.js and MySQL backend with Midtrans payments, and deployed a license-plate OCR service on Google Cloud Run.',
    stack: ['Node.js', 'GCP Cloud Run', 'MySQL', 'Midtrans'],
    repoUrl: 'https://github.com/Automation',
  },
  {
    id: 'stuntshield',
    title: 'StuntShield',
    kind: 'GitHub · CI/CD',
    summary:
      'Bangkit capstone team project for stunting prediction and food recommendations. I handled the Cloud Build CI/CD pipeline, secret configuration, deployment ports, and search/model API wiring.',
    stack: ['Python', 'GCP Cloud Build', 'CI/CD', 'REST API'],
    repoUrl: 'https://github.com/StuntShield/stuntshield-cicd',
  },
  {
    id: 'kasir-mamat',
    title: 'Kasir Mamat Coffee Shop',
    kind: 'GitHub · Backend',
    summary:
      'Team point-of-sale web application for a coffee shop. I focused on the JavaScript backend — building transaction and order APIs, real-time WebSocket updates, and product/user services.',
    stack: ['JavaScript', 'Node.js', 'WebSocket', 'REST API'],
    repoUrl: 'https://github.com/Kasir-Mamat-Coffe-Shop/Backend-MamatCoffee',
  },
  {
    id: 'mlgc-submission',
    title: 'MLGC Prediction API',
    kind: 'GitHub',
    summary:
      'Dockerized JavaScript API built for Google Cloud coursework that accepts image uploads, runs pre-trained model inference, and stores prediction results behind REST endpoints.',
    stack: ['JavaScript', 'Docker', 'GCP'],
    repoUrl: 'https://github.com/rafaelsety/mlgc-submission',
  },
  {
    id: 'bookself-api',
    title: 'Bookshelf API',
    kind: 'GitHub',
    summary:
      'Straightforward Node.js REST API for managing book records with full CRUD endpoints, request validation, and query filters for reading status and titles.',
    stack: ['Node.js', 'JavaScript', 'REST API'],
    repoUrl: 'https://github.com/rafaelsety/bookself-api',
  },
  {
    id: 'petshop-pawpaw',
    title: 'Petshop Pawpaw',
    kind: 'GitHub',
    summary:
      'PHP web application built with CodeIgniter for managing pet shop products, customer accounts, and storefront orders backed by a relational SQL database.',
    stack: ['PHP', 'CodeIgniter', 'MySQL'],
    repoUrl: 'https://github.com/rafaelsety/petshop-pawpaw',
  },
];

export const BACKGROUND_SUMMARY =
  'I started out building backend APIs and cloud projects before leaning deeper into Linux administration, containerization, and production reliability. Across internships and freelance roles, I have enjoyed working close to the infrastructure layer, debugging servers, simplifying deployments, and helping teams ship with fewer surprises.';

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
    org: 'Klinik Pendidikan MIPA (KPM)',
    role: 'Administration & IT Staff',
    period: 'Aug 2025 – Nov 2025',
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

export const TOOL_GROUPS = [
  {
    id: 'infra',
    category: 'Infrastructure & Proxies',
    items: [
      { id: 'docker', name: 'Docker' },
      { id: 'linux', name: 'Linux / Ubuntu' },
      { id: 'nginx', name: 'Nginx' },
      { id: 'traefik', name: 'Traefik' },
      { id: 'haproxy', name: 'HAProxy' },
      { id: 'pm2', name: 'PM2' },
      { id: 'bash', name: 'Bash' },
    ],
  },
  {
    id: 'cloud',
    category: 'Cloud & Delivery',
    items: [
      { id: 'gcp', name: 'Google Cloud' },
      { id: 'github-actions', name: 'GitHub Actions' },
      { id: 'gitlab', name: 'GitLab CI' },
      { id: 'grafana', name: 'Grafana' },
      { id: 'git', name: 'Git' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend & Frameworks',
    items: [
      { id: 'nodejs', name: 'Node.js' },
      { id: 'bun', name: 'Bun / Elysia.js' },
      { id: 'express', name: 'Express.js' },
      { id: 'nextjs', name: 'Next.js' },
      { id: 'php', name: 'PHP' },
      { id: 'laravel', name: 'Laravel / Octane' },
      { id: 'codeigniter', name: 'CodeIgniter' },
      { id: 'python', name: 'Python / Flask' },
    ],
  },
  {
    id: 'data',
    category: 'Data & Realtime',
    items: [
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'mysql', name: 'MySQL' },
      { id: 'patroni', name: 'Patroni & etcd' },
      { id: 'websocket', name: 'WebSocket' },
    ],
  },
];

export const CONTACT = {
  note: 'Always happy to talk about infrastructure, backend systems, or new engineering work.',
  subnote:
    'If you are looking for someone who cares about clean deployments, steady servers, and practical backend code, feel free to reach out by email or connect on GitHub and LinkedIn.',
  email: 'rflqwerty06@gmail.com',
  github: 'https://github.com/rafaelsety',
  linkedin: 'https://www.linkedin.com/in/rafaelsetyadin',
  avatarSticker: asset('assets/stickers/avatar-oc-3.webp'),
};
