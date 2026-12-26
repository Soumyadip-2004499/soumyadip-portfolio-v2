export type ProjectCategory = 'ALL' | 'AI / ML' | 'CLOUD' | 'FULL-STACK' | 'VISION & 3D';

export interface ProjectItem {
  id: string;
  tapeCode: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  categoryLabel: string;
  year: string;
  role: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  accent: string;
  image?: string;
  secondaryImage?: string;
  coverPattern: 'grid' | 'terminal' | 'waves' | 'radar' | 'lamp' | 'ledger';
  github?: string;
  demo?: string;
  paper?: string;
  badge?: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'cropsense-ai',
    tapeCode: 'VHS-01',
    title: 'CropSense AI',
    shortTitle: 'CROPSENSE AI',
    category: 'AI / ML',
    categoryLabel: 'ML · IEEE PUBLISHED',
    year: '2026',
    role: 'Lead ML Researcher',
    tagline: 'IEEE-published yield prediction across 105 Corn Belt counties (R² = 0.9333).',
    description:
      'Machine learning framework fusing 39 years of soil health and climate telemetry across 105 US Corn Belt counties to deliver sub-300 ms crop yield forecasts via FastAPI.',
    problem:
      'Farmers face unpredictable harvest yields driven by volatile climate anomalies and degrading soil parameters without accessible decision support.',
    solution:
      'Trained and benchmarked regression ensembles, demonstrating fine-tuned XGBoost reaches R² = 0.9333 on corn and 0.9146 on soybean forecasting.',
    features: [
      '39-year longitudinal dataset spanning 105 Corn Belt counties',
      'Fine-tuned XGBoost pipeline (R² = 0.9333 corn / 0.9146 soybean)',
      'Sub-300 ms FastAPI inference endpoint deployed live on Render',
      'Published in IEEE Xplore (July 2026, Doc ID: 11604691)',
    ],
    stack: ['Python', 'XGBoost', 'FastAPI', 'Scikit-learn', 'Pandas'],
    accent: '#E8F020',
    image: '/images/projects/yield-prediction.jpg',
    secondaryImage: '/images/projects/cropsense-metrics.png',
    coverPattern: 'radar',
    github: 'https://github.com/Soumyadip-2004499/Machine-learning-framework-yield-prediction',
    demo: 'https://cropsense-ai-api.onrender.com/',
    paper: 'https://ieeexplore.ieee.org/document/11604691',
    badge: 'IEEE 2026',
  },
  {
    id: 'nextlearning',
    tapeCode: 'VHS-02',
    title: 'NextLearning',
    shortTitle: 'NEXTLEARNING',
    category: 'FULL-STACK',
    categoryLabel: 'FULL-STACK AI',
    year: '2026',
    role: 'Full Stack & AI Engineer',
    tagline: 'Multilingual voice-first career & government-scheme platform for rural India.',
    description:
      'An AI-powered learning-to-livelihood ecosystem built for Citi India Hackathon 2026, pairing a grounded Gemini Voice HUD with weighted career matching across 12 sectors.',
    problem:
      'Over 68% of rural Indian students hit a post-schooling guidance void — losing track of vocational skills and verified government subsidies.',
    solution:
      'Built a low-bandwidth, voice-first platform with milestone roadmaps (DIKSHA, SWAYAM, Skill India), a 7-stage scheme tracker, and a facilitator console.',
    features: [
      'Explainable weighted career-matching engine (30/25/25/20 scoring)',
      'Grounded Voice HUD powered by Google Gemini with regional language support',
      '7-stage pipeline tracker for PM Surya Ghar, PM-YASASVI & NAPS',
      'Facilitator Console with 23 published modules & 69 lessons',
    ],
    stack: ['Next.js 16', 'React 19', 'Gemini AI', 'Prisma', 'Supabase'],
    accent: '#3B82F6',
    image: '/images/projects/nextlearning.jpg',
    coverPattern: 'grid',
    github: 'https://github.com/Soumyadip-2004499/NextLearning',
    demo: 'https://nextlearning-sc.vercel.app/',
    badge: 'HACKATHON',
  },
  {
    id: 'distributed-job-scheduler',
    tapeCode: 'VHS-03',
    title: 'Distributed Job Scheduler',
    shortTitle: 'JOB SCHEDULER',
    category: 'CLOUD',
    categoryLabel: 'DISTRIBUTED SYSTEMS',
    year: '2026',
    role: 'Backend & Systems Engineer',
    tagline: 'Fault-tolerant IMMEDIATE / SCHEDULED / CRON engine with DLQ & Grafana.',
    description:
      'A high-reliability distributed job orchestration engine built on Redis Streams, supporting retries with exponential backoff, dead-letter queues, worker heartbeats, and observability.',
    problem:
      'Single-node cron scripts silently drop tasks on worker crashes, creating duplicate executions and blind operational failures.',
    solution:
      'Architected a decoupled producer-consumer cluster with lease-based worker heartbeats, automated DLQ routing, and live Prometheus + Grafana dashboards.',
    features: [
      'IMMEDIATE, SCHEDULED, and CRON execution modes',
      'Redis Streams consumer groups with exponential retry & DLQ',
      'Worker heartbeat monitoring & crash-recovery reassignment',
      'Full Prometheus metrics & Grafana observability stack',
    ],
    stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Prometheus', 'Grafana'],
    accent: '#EF4444',
    coverPattern: 'terminal',
    github: 'https://github.com/Soumyadip-2004499/Distributed-Job-Scheduler',
    badge: 'SYSTEMS',
  },
  {
    id: 'platevision-ai',
    tapeCode: 'VHS-04',
    title: 'PlateVision AI',
    shortTitle: 'PLATEVISION AI',
    category: 'VISION & 3D',
    categoryLabel: 'COMPUTER VISION',
    year: '2026',
    role: 'Computer Vision Engineer',
    tagline: 'Indian ANPR pipeline with YOLOv8 localization & dual OCR engines.',
    description:
      'Automated Number Plate Recognition pipeline tuned for Indian license plates, combining real-time YOLOv8 bounding-box localization with PaddleOCR / EasyOCR fallback and a history dashboard.',
    problem:
      'Non-standard fonts, skew, glare, and low-light captures severely degrade single-engine OCR accuracy on Indian vehicles.',
    solution:
      'Combined custom YOLOv8 detection, perspective rectification, and a dual-OCR voting pipeline backed by FastAPI and Next.js history logging.',
    features: [
      'YOLOv8 plate detection with confidence thresholding',
      'Dual OCR verification via PaddleOCR & EasyOCR',
      'OpenCV contrast, deskew & morphological preprocessing',
      'Live recognition dashboard with searchable plate logs',
    ],
    stack: ['Python', 'YOLOv8', 'OpenCV', 'PaddleOCR', 'FastAPI'],
    accent: '#F59E0B',
    image: '/images/projects/vehicle-number-plate.jpg',
    coverPattern: 'radar',
    github: 'https://github.com/Soumyadip-2004499/PlateVision-AI',
    badge: 'YOLOv8',
  },
  {
    id: 'anatomiq',
    tapeCode: 'VHS-05',
    title: 'Anatomiq',
    shortTitle: 'ANATOMIQ 3D',
    category: 'VISION & 3D',
    categoryLabel: '3D INTERACTIVE WEB',
    year: '2026',
    role: 'Creative 3D Engineer',
    tagline: 'Interactive 3D human anatomy explorer with organ hotspots & quizzes.',
    description:
      'An educational 3D exploration platform where students orbit high-detail organs, tap anatomical hotspots for medical notes, and test retention with randomized quizzes.',
    problem:
      'Static 2D textbook diagrams flatten spatial anatomy and make self-testing tedious for learners.',
    solution:
      'Engineered fluid WebGL organ inspection with Three.js, GSAP camera choreography, curated organ library, and interactive randomized quiz loops.',
    features: [
      'Interactive 3D rotation, zoom & touch-friendly orbit controls',
      'Clickable anatomical hotspots with clinical descriptions',
      'Organized organ library (Heart, Brain & core systems)',
      'Randomized organ-specific knowledge quizzes',
    ],
    stack: ['Next.js 16', 'Three.js', 'TypeScript', 'GSAP'],
    accent: '#10B981',
    image: '/images/projects/anatomiq.webp',
    coverPattern: 'waves',
    github: 'https://github.com/Soumyadip-2004499/Anatomiq',
    demo: 'https://anatomiq-sc.vercel.app',
    badge: '3D WEB',
  },
  {
    id: 'biteloop',
    tapeCode: 'VHS-06',
    title: 'BiteLoop',
    shortTitle: 'BITELOOP',
    category: 'FULL-STACK',
    categoryLabel: 'SWIGGY MCP PROTOTYPE',
    year: '2026',
    role: 'Full Stack & Agent Lead',
    tagline: 'Campus group food-ordering, P2P split math & Swiggy MCP prototype.',
    description:
      'Built for Swiggy Squad at SRM IST Kattankulathur: an AI mediator orchestrating group intent, per-head budgets, hostel curfew drop-points, and OAuth 2.1 + PKCE Swiggy MCP integration.',
    problem:
      'Group hostel food orders devolve into messy spreadsheets, expired menu items, and missed curfew gates.',
    solution:
      'Designed a 6-step animated flow backed by an Express JSON-RPC 2.0 MCP client with integer-rupee split reconciliation, auto re-planning, and dry-run checkout safety.',
    features: [
      'Server-side OAuth 2.1 + PKCE & Streamable HTTP JSON-RPC 2.0 MCP client',
      'Natural-language intent parser for diets, budgets & curfew alerts',
      'Integer-rupee itemized P2P split math & auto item-unavailable re-plan',
      'Dry-Run Checkout Gate with live MCP audit inspector & Ops dashboard',
    ],
    stack: ['React', 'Vite', 'Express', 'Swiggy MCP', 'Tailwind v4'],
    accent: '#F97316',
    image: '/images/projects/biteloop.png',
    coverPattern: 'grid',
    github: 'https://github.com/Soumyadip-2004499/BiteLoop',
    demo: 'https://bite-loop-sk.vercel.app/',
    badge: 'MCP AGENT',
  },
  {
    id: 'pennywise',
    tapeCode: 'VHS-07',
    title: 'PennyWise',
    shortTitle: 'PENNYWISE',
    category: 'FULL-STACK',
    categoryLabel: 'FINTECH ANALYTICS',
    year: '2026',
    role: 'Product & Frontend Engineer',
    tagline: 'Editorial personal finance & expense intelligence dashboard.',
    description:
      'A sleek client-side financial command center combining executive cashflow KPIs, velocity area charts, recurring-subscription detection, and proactive budget meters.',
    problem:
      'Everyday budgeting apps bury actionable spending patterns behind clunky forms and opaque paywalls.',
    solution:
      'Built a fast, privacy-first analytics suite with Zod-validated ledger CRUD, multi-dimensional filters, and a rule-based spending insights engine.',
    features: [
      '4 executive KPIs with period-over-period comparisons & animated counters',
      'Income vs Expenses bars, velocity area chart & category donut charts',
      'Automatic surge, recurring subscription & weekend spike detection',
      'Multi-axis filtered transaction ledger with Zod form validation',
    ],
    stack: ['React', 'TypeScript', 'Zod', 'Recharts', 'Tailwind CSS'],
    accent: '#22C55E',
    coverPattern: 'ledger',
    github: 'https://github.com/Soumyadip-2004499/Pennywise',
    demo: 'https://pennywise-roan.vercel.app',
  },
  {
    id: 'nexus-ai',
    tapeCode: 'VHS-08',
    title: 'Nexus AI',
    shortTitle: 'NEXUS AI',
    category: 'CLOUD',
    categoryLabel: 'UI REGISTRY · DEVTOOLS',
    year: '2026',
    role: 'Creator & UI Systems Dev',
    tagline: 'shadcn/ui registry recreating Claude Code, Codex & Grok terminal UIs.',
    description:
      'An accessible React component registry shipping terminal-faithful coding agent interfaces (Claude Code, OpenAI Codex, Grok) as drop-in shadcn registry blocks.',
    problem:
      'Teams documenting AI coding workflows resort to brittle screenshots or heavy iframes.',
    solution:
      'Authored high-fidelity, copy-pasteable React blocks installable via a custom shadcn CLI namespace for live docs and product demos.',
    features: [
      'Pixel-faithful Claude Code, OpenAI Codex & Grok session components',
      'Installable directly via shadcn/ui registry namespace',
      'Accessible keyboard navigation & composable block primitives',
      'Zero iframes or static screenshot bloat',
    ],
    stack: ['React', 'TypeScript', 'shadcn/ui', 'Tailwind CSS'],
    accent: '#818CF8',
    image: '/images/projects/nexus-ai.png',
    coverPattern: 'terminal',
    github: 'https://github.com/Soumyadip-2004499/Nexus-AI',
    demo: 'https://nexus-ai-sc.vercel.app/',
    badge: 'REGISTRY',
  },
  {
    id: 'servicenow-loaner',
    tapeCode: 'VHS-09',
    title: 'ServiceNow Loaner App',
    shortTitle: 'LOANER ITSM',
    category: 'CLOUD',
    categoryLabel: 'ENTERPRISE CLOUD',
    year: '2026',
    role: 'ServiceNow Developer',
    tagline: 'Scoped enterprise app automating temporary loaner device workflows.',
    description:
      'Built in ServiceNow Studio to digitize hardware loaner lifecycles — from self-service portal submission and approval routing to asset tracking and return reminders.',
    problem:
      'Manual spreadsheet tracking of temporary IT equipment leads to delayed approvals and lost hardware inventory.',
    solution:
      'Implemented a scoped ServiceNow application powered by Flow Designer, GlideScript business rules, CMDB inventory state updates, and automated notifications.',
    features: [
      'Automated multi-stage approval & lifecycle state machine',
      'Real-time inventory tracking & overdue return notifications',
      'Self-service portal integration for end users',
      'Scoped app architecture with role-based access control',
    ],
    stack: ['ServiceNow', 'JavaScript', 'GlideScript', 'ITSM', 'Flow Designer'],
    accent: '#62D84E',
    image: '/images/projects/servicenow.jpg',
    coverPattern: 'grid',
    github: 'https://github.com/Soumyadip-2004499/ServiceNow-Loaner-Request-App',
  },
  {
    id: 'automediq',
    tapeCode: 'VHS-10',
    title: 'AutoMedIQ',
    shortTitle: 'AUTOMEDIQ',
    category: 'AI / ML',
    categoryLabel: 'HEALTHCARE ML',
    year: '2025',
    role: 'ML Developer',
    tagline: 'Multi-disease ML screening for Diabetes, PCOS, Anemia & Thyroid Cancer.',
    description:
      'Unified diagnostic screening interface leveraging trained classification models across clinical biomarkers with balanced preprocessing and interpretable risk summaries.',
    problem:
      'Early risk awareness for metabolic and endocrine conditions is often delayed by fragmented, inaccessible screening tools.',
    solution:
      'Consolidated four specialized clinical classifiers into an intuitive Streamlit application focused on recall/F1 sensitivity in imbalanced health datasets.',
    features: [
      'Simultaneous screening across 4 endocrine & metabolic disorders',
      'Class-imbalance handling tuned for Precision, Recall & F1',
      'Normalized clinical input pipeline & instant risk breakdown',
      'Clean patient-friendly web interface via Streamlit',
    ],
    stack: ['Python', 'Streamlit', 'Scikit-learn', 'Pandas'],
    accent: '#EC4899',
    image: '/images/projects/automediq.jpg',
    coverPattern: 'waves',
    github: 'https://github.com/Soumyadip-2004499/AutoMedIQ',
  },
  {
    id: 'doctors-appointment',
    tapeCode: 'VHS-11',
    title: 'Doctors Appointment Platform',
    shortTitle: 'TELEHEALTH',
    category: 'FULL-STACK',
    categoryLabel: 'FULL-STACK · WEBRTC',
    year: '2026',
    role: 'Full Stack Developer',
    tagline: 'Full-stack appointment scheduling & peer-to-peer WebRTC consultations.',
    description:
      'End-to-end telehealth platform connecting patients and doctors with calendar slot booking, secure role dashboards, and real-time browser video consultations.',
    problem:
      'Remote patients face friction jumping between booking forms, payment links, and external video apps.',
    solution:
      'Integrated appointment management, authentication, and peer-to-peer WebRTC video calls inside one cohesive Next.js 15 & React 19 application.',
    features: [
      'Peer-to-peer WebRTC video consultations inside browser',
      'Doctor & patient dashboards with scheduling calendar',
      'Secure session handling & booking lifecycle tracking',
      'Responsive UI engineered with React 19 & Tailwind CSS',
    ],
    stack: ['React 19', 'Next.js 15', 'WebRTC', 'Node.js', 'Tailwind CSS'],
    accent: '#06B6D4',
    image: '/images/projects/doctors-appointment.jpg',
    coverPattern: 'grid',
    github: 'https://github.com/Soumyadip-2004499/Doctors-Appointment-Platform',
  },
  {
    id: 'untouchable-lamp',
    tapeCode: 'VHS-12',
    title: 'The Untouchable Lamp',
    shortTitle: 'UNTOUCHABLE LAMP',
    category: 'VISION & 3D',
    categoryLabel: 'PHYSICS & WEB AUDIO',
    year: '2026',
    role: 'Creative Coder',
    tagline: 'Zero-dependency HTML5 Canvas physics & procedural Web Audio toy.',
    description:
      'An interactive physics web toy where visitors flick a realistic wall switch or pull a slingshot to swing the lampshade and shatter the bulb with procedural sound synthesis.',
    problem:
      'Explored building tactile real-time lighting, elastic physics, and crisp audio synthesis with zero external libraries.',
    solution:
      'Authored a custom 2D gravity/elasticity/collision engine on HTML5 Canvas paired with real-time Web Audio API switch clicks, zaps, slingshot twangs, and shattering glass.',
    features: [
      'Custom 2D physics: gravity, slingshot elasticity & shattering particles',
      'Dynamic canvas lighting, warm glow & startup flicker sequence',
      '100% procedural Web Audio API sound design (zero audio assets)',
      'Zero external dependencies — pure HTML, CSS & Vanilla JS',
    ],
    stack: ['HTML5 Canvas', 'Web Audio API', 'JavaScript', 'CSS3'],
    accent: '#FACC15',
    coverPattern: 'lamp',
    github: 'https://github.com/Soumyadip-2004499/The-Untouchable-Lamp',
    demo: 'https://the-untouchable-lamp.vercel.app',
    badge: 'WEB AUDIO',
  },
];

export const archiveProjects = [
  {
    name: 'Real Estate Application',
    stack: 'Next.js · Node.js · AWS · MongoDB',
    href: 'https://github.com/Soumyadip-2004499/Real-Estate-Application',
  },
  {
    name: 'MERN AI Finance Platform',
    stack: 'MERN · Receipt OCR · Stripe',
    href: 'https://github.com/Soumyadip-2004499/MERN-AI-Finance-Platform',
  },
  {
    name: 'Aura Mental Health',
    stack: 'React · Node.js · Gemini AI',
    href: 'https://github.com/Soumyadip-2004499/Aura-Mental-Health',
  },
  {
    name: 'MATLAB Plate Detection',
    stack: 'MATLAB · Image Processing · OCR',
    href: 'https://github.com/Soumyadip-2004499/Vehicle-Number-Plate-Detection-System-from-Video',
  },
  {
    name: 'Campus Assistant',
    stack: 'Python · Dialogue Engine · GUI',
    href: 'https://github.com/Soumyadip-2004499/Campus-Assistant',
  },
  {
    name: 'NEON-NEXUX',
    stack: 'GSAP · Scroll Canvas · Web',
    href: 'https://github.com/Soumyadip-2004499/NEON-NEXUX',
  },
];
