export interface ProfileHighlight {
  id: string;
  label: string;
  meta: string;
  cardKicker: string;
  cardTitle: string;
  cardDesc: string;
  accent: string;
  link?: string;
}

export const profile = {
  fullName: 'Soumyadip Chattopadhyay',
  firstName: 'Soumyadip',
  wordmark: 'SOUMYADIP',
  year: '2026',
  kicker: 'OPEN TO AI / GENAI · CLOUD & DEVOPS · BACKEND ROLES',
  headline:
    'A B.Tech CSE undergrad & IEEE-published researcher engineering intelligent AI systems, cloud architectures, and resilient full-stack software.',
  bio: 'Great engineering is about solving real problems with simple, reliable, and scalable solutions — building impactful systems from SRM IST Kattankulathur, Chennai.',
  philosophy: 'while (curiosity) { learn → build → improve; }',
  location: 'CHENNAI, IN',
  university: 'SRM IST // B.TECH CSE',
  graduation: '2023–2027',
  subtitle: 'AI + CLOUD SYSTEMS',
  email: 'soumyadipchattopadyay1268@gmail.com',
  avatar: '/images/profile.jpg',
  resumeUrl: '/resume.pdf',
  socials: [
    { label: 'Email', href: 'mailto:soumyadipchattopadyay1268@gmail.com', key: 'mail' },
    { label: 'GitHub', href: 'https://github.com/Soumyadip-2004499', key: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/soumyadip-chattopadhyay-338343330/', key: 'linkedin' },
    { label: 'IEEE Xplore', href: 'https://ieeexplore.ieee.org/author/757644752453411', key: 'ieee' },
    { label: 'Scopus', href: 'https://www.scopus.com/pages/authors/60765542700', key: 'scopus' },
  ] as const,
  metrics: [
    { value: '7×', label: 'CERTIFIED' },
    { value: 'IEEE', label: 'PUBLISHED' },
    { value: '0.93', label: 'PEAK R²' },
    { value: '60+', label: 'MENTORED' },
  ],
  experienceAndBuilds: [
    {
      id: 'exp-srm',
      label: 'SRM IST KATTANKULATHUR',
      meta: '2023–2027',
      cardKicker: 'EDUCATION / B.TECH CSE',
      cardTitle: 'SRM Institute of Science & Technology',
      cardDesc:
        'Computer Science & Engineering undergrad focusing on Artificial Intelligence, Cloud Computing, DevOps & Distributed Systems. Project & Hackathon Lead.',
      accent: '#E8F020',
    },
    {
      id: 'exp-ieee',
      label: 'IEEE XPLORE RESEARCHER',
      meta: 'JUL 2026',
      cardKicker: 'PUBLICATION / IEEE XPLORE',
      cardTitle: 'Crop Yield Prediction Framework',
      cardDesc:
        'Published ML research combining 39 years of soil health & climate data across 105 Corn Belt counties — fine-tuned XGBoost achieved R² = 0.9333 (corn) & 0.9146 (soybean).',
      accent: '#3B82F6',
      link: 'https://ieeexplore.ieee.org/document/11604691',
    },
    {
      id: 'exp-nextlearning',
      label: 'NEXTLEARNING (CITI HACKATHON)',
      meta: '2026',
      cardKicker: 'FULL-STACK AI / VOICE HUD',
      cardTitle: 'AI Learning-to-Livelihood Ecosystem',
      cardDesc:
        'Multilingual, voice-first career navigation & government-scheme tracker for rural students powered by Next.js 16, Google Gemini AI, Prisma & Supabase.',
      accent: '#10B981',
      link: 'https://nextlearning-sc.vercel.app/',
    },
    {
      id: 'exp-ashram',
      label: 'RAMAKRISHNA ABHENANDA ASHRAM',
      meta: 'VOLUNTEER',
      cardKicker: 'COMMUNITY / MENTORSHIP',
      cardTitle: 'Volunteer Educator',
      cardDesc:
        'Mentoring 60+ students with hands-on foundational learning, problem-solving guidance, and consistent academic support.',
      accent: '#F59E0B',
    },
  ] as ProfileHighlight[],
  stackAndRecognition: [
    {
      id: 'stk-cloud',
      label: 'AWS · DOCKER · K8S · JENKINS',
      meta: 'CLOUD',
      cardKicker: 'INFRASTRUCTURE / DEVOPS',
      cardTitle: 'Cloud & Distributed Systems',
      cardDesc:
        'AWS Solutions Architect – Associate, Docker, Kubernetes, Jenkins, Redis Streams, Prometheus, Grafana & fault-tolerant job schedulers.',
      accent: '#F97316',
    },
    {
      id: 'stk-ai',
      label: 'GEMINI · XGBOOST · YOLOV8',
      meta: 'AI / ML',
      cardKicker: 'INTELLIGENCE / GENAI & CV',
      cardTitle: 'Applied AI & Computer Vision',
      cardDesc:
        'Grounded LLM agents, RAG pipelines (OCI GenAI & SAP BTP), Scikit-learn, XGBoost regression, OpenCV, YOLOv8 & dual OCR pipelines.',
      accent: '#818CF8',
    },
    {
      id: 'stk-web',
      label: 'REACT 19 · NEXT.JS 16 · FASTAPI',
      meta: 'STACK',
      cardKicker: 'FULL-STACK / WEB & APIS',
      cardTitle: 'Modern Web Engineering',
      cardDesc:
        'TypeScript, Python, Java, C/C++, Node.js, Express, FastAPI, PostgreSQL, MongoDB, Prisma ORM, Three.js & Tailwind CSS.',
      accent: '#22C55E',
    },
    {
      id: 'stk-certs',
      label: '7× CLOUD & AI CERTIFIED',
      meta: 'VERIFIED',
      cardKicker: 'CREDENTIALS / 2025–2026',
      cardTitle: 'AWS · Oracle · SAP · ServiceNow',
      cardDesc:
        'AWS SAA, AWS AI & Cloud Practitioner, Oracle OCI 2025 GenAI Pro, SAP Generative AI Developer, ServiceNow CSA & CAD.',
      accent: '#E8F020',
    },
  ] as ProfileHighlight[],
  techBadges: [
    { group: 'LANGUAGES', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C / C++', 'SQL'] },
    { group: 'WEB & API', items: ['React 19', 'Next.js 16', 'Node.js', 'Express', 'FastAPI', 'Tailwind v4'] },
    { group: 'AI & VISION', items: ['Gemini AI', 'XGBoost', 'Scikit-learn', 'YOLOv8', 'OpenCV', 'RAG / LLMs'] },
    { group: 'CLOUD & OPS', items: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Redis', 'Prometheus', 'Grafana', 'ServiceNow'] },
    { group: 'DATA', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Prisma', 'Supabase', 'JDBC'] },
  ],
};
