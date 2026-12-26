export interface VaultItem {
  id: string;
  kind: 'CERTIFICATION' | 'PUBLICATION' | 'PROFILE';
  code: string;
  title: string;
  shortLabel: string;
  issuer: string;
  date: string;
  credentialId?: string;
  category: string;
  description: string;
  skills: string[];
  verifyLink?: string;
  documentPath?: string;
  accent: string;
  metric?: string;
}

export const vaultItems: VaultItem[] = [
  {
    id: 'cert-aws-saa',
    kind: 'CERTIFICATION',
    code: 'AWS-SAA',
    title: 'AWS Certified Solutions Architect – Associate',
    shortLabel: 'AWS SAA',
    issuer: 'Amazon Web Services',
    date: 'AUG 25, 2026',
    credentialId: '7760ebfef0f34507a5beb05aecb4334f',
    category: 'CLOUD ARCHITECTURE',
    description:
      'Validates comprehensive expertise in designing resilient, high-performing, secure, and cost-optimized distributed architectures on AWS using the Well-Architected Framework.',
    skills: ['AWS', 'Cloud Architecture', 'High Availability', 'VPC & Networking', 'Cost Optimization'],
    verifyLink: 'https://www.credly.com/badges/faa93222-21a3-4ffb-8281-52a3c0af2c74/public_url',
    documentPath: '/certificates/aws-solutions-architect.pdf',
    accent: '#FF9900',
  },
  {
    id: 'pub-ieee-2026',
    kind: 'PUBLICATION',
    code: 'IEEE-01',
    title: 'ML Framework for Yield Prediction Using Soil Health & Climate Data',
    shortLabel: 'IEEE PAPER',
    issuer: 'IEEE Xplore Conference',
    date: 'JUL 2026',
    credentialId: 'DOC 11604691',
    category: 'PEER-REVIEWED RESEARCH',
    description:
      'Presents an AI-based crop yield forecasting framework merging 39 years of soil health and climate telemetry across 105 Corn Belt counties. Fine-tuned XGBoost achieved R² = 0.9333 (corn) and 0.9146 (soybean).',
    skills: ['XGBoost', 'Feature Engineering', 'Climate Telemetry', 'Agri-AI', 'Scopus Indexed'],
    verifyLink: 'https://ieeexplore.ieee.org/document/11604691',
    accent: '#E8F020',
    metric: 'R² 0.9333',
  },
  {
    id: 'cert-servicenow-cad',
    kind: 'CERTIFICATION',
    code: 'NOW-CAD',
    title: 'ServiceNow Certified Application Developer',
    shortLabel: 'SNW CAD',
    issuer: 'ServiceNow',
    date: 'APR 29, 2026',
    category: 'CLOUD DEVELOPMENT',
    description:
      'Certifies skills to design, develop, test, and deploy enterprise business applications using ServiceNow Studio, Glide APIs, Client Scripts, Business Rules, and REST integrations.',
    skills: ['ServiceNow', 'JavaScript', 'GlideScript', 'Flow Designer', 'REST APIs'],
    verifyLink: 'https://www.credly.com/badges/e9b8d010-e020-4c11-bd79-e377cc9bfeff/public_url',
    documentPath: '/certificates/servicenow-cad.pdf',
    accent: '#62D84E',
  },
  {
    id: 'cert-sap-genai',
    kind: 'CERTIFICATION',
    code: 'SAP-GAI',
    title: 'SAP Certified – SAP Generative AI Developer',
    shortLabel: 'SAP GENAI',
    issuer: 'SAP',
    date: 'MAR 20, 2026',
    category: 'GENERATIVE AI',
    description:
      'Demonstrates proven capability to implement generative AI solutions on SAP Business Technology Platform (BTP), orchestrating foundation models and enterprise AI extensions.',
    skills: ['SAP BTP', 'Generative AI Hub', 'Prompt Engineering', 'Enterprise AI'],
    verifyLink: 'https://www.credly.com/badges/b60765a1-43eb-4559-8859-89c64c21f26c/public_url',
    documentPath: '/certificates/sap-gen-ai.pdf',
    accent: '#0FAAFF',
  },
  {
    id: 'cert-aws-aif',
    kind: 'CERTIFICATION',
    code: 'AWS-AIF',
    title: 'AWS Certified AI Practitioner',
    shortLabel: 'AWS AI',
    issuer: 'Amazon Web Services',
    date: 'MAR 18, 2026',
    credentialId: 'ea747f849e0d4fe88704606ea4394c83',
    category: 'ARTIFICIAL INTELLIGENCE',
    description:
      'Certifies deep familiarity with AI, machine learning, foundation models, Amazon Bedrock, prompt engineering, and responsible AI governance.',
    skills: ['Generative AI', 'Amazon Bedrock', 'ML Foundations', 'Responsible AI'],
    verifyLink: 'https://www.credly.com/badges/18a5857f-b065-44f4-aabe-568c0017e318/public_url',
    documentPath: '/certificates/aws-ai-practitioner.pdf',
    accent: '#A855F7',
  },
  {
    id: 'cert-aws-clf',
    kind: 'CERTIFICATION',
    code: 'AWS-CLF',
    title: 'AWS Certified Cloud Practitioner',
    shortLabel: 'AWS CLOUD',
    issuer: 'Amazon Web Services',
    date: 'FEB 09, 2026',
    credentialId: '2d004fd0fe7c49cdb61bcc91e31818c1',
    category: 'CLOUD COMPUTING',
    description:
      'Validates foundational mastery of AWS Cloud platform, global infrastructure, IAM security policies, architectural principles, pricing, and compliance.',
    skills: ['AWS', 'IAM', 'Security & Compliance', 'Global Infra', 'Cloud Economics'],
    verifyLink: 'https://www.credly.com/badges/769564f5-1984-4cfb-9324-d075946f7f93/public_url',
    documentPath: '/certificates/aws-cloud-practitioner.pdf',
    accent: '#F59E0B',
  },
  {
    id: 'cert-servicenow-csa',
    kind: 'CERTIFICATION',
    code: 'NOW-CSA',
    title: 'ServiceNow Certified System Administrator',
    shortLabel: 'SNW CSA',
    issuer: 'ServiceNow',
    date: 'JAN 30, 2026',
    credentialId: '27518571',
    category: 'CLOUD ADMINISTRATION',
    description:
      'Demonstrates practical mastery in configuring and administering the ServiceNow platform, CMDB, automated ITSM workflows, notifications, and access governance.',
    skills: ['ITSM', 'CMDB', 'Workflow Automation', 'Platform Admin', 'ServiceNow'],
    verifyLink: 'https://www.credly.com/badges/d61fad55-85e6-4668-bb98-2517ec8289b7/public_url',
    documentPath: '/certificates/servicenow-csa.pdf',
    accent: '#22C55E',
  },
  {
    id: 'cert-oci-genai',
    kind: 'CERTIFICATION',
    code: 'OCI-GAI',
    title: 'OCI 2025 Certified Generative AI Professional',
    shortLabel: 'ORACLE AI',
    issuer: 'Oracle Cloud',
    date: 'SEP 30, 2025',
    credentialId: '101240948OCI25GAIOCP',
    category: 'GENERATIVE AI',
    description:
      'Validates end-to-end expertise in Large Language Models, Retrieval-Augmented Generation (RAG) pipelines, semantic search with vector embeddings, and model fine-tuning on OCI.',
    skills: ['Oracle Cloud', 'LLMs', 'RAG Systems', 'Vector Databases', 'Fine-Tuning'],
    verifyLink:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=74DD214110FE4204A574F4E5F6ADF3B804CF052D9BA8CCBFDCB2614E42BAEACB',
    documentPath: '/certificates/oracle-gen-ai.pdf',
    accent: '#EF4444',
  },
  {
    id: 'profile-scopus',
    kind: 'PROFILE',
    code: 'SCOPUS',
    title: 'Scopus Indexed Author Record',
    shortLabel: 'SCOPUS ID',
    issuer: 'Elsevier Scopus',
    date: '2026',
    credentialId: '60765542700',
    category: 'ACADEMIC INDEX',
    description:
      'Verified Scopus researcher record indexing Soumyadip Chattopadhyay’s peer-reviewed AI and agricultural data-science publication.',
    skills: ['Research Indexing', 'Machine Learning', 'IEEE Proceedings'],
    verifyLink: 'https://www.scopus.com/pages/authors/60765542700',
    accent: '#F97316',
    metric: 'AUTHOR',
  },
  {
    id: 'profile-github',
    kind: 'PROFILE',
    code: 'GH-OSS',
    title: '18+ Open-Source Builds & Prototypes',
    shortLabel: 'GITHUB',
    issuer: 'github.com/Soumyadip-2004499',
    date: 'ACTIVE',
    category: 'OPEN SOURCE',
    description:
      'Continuous shipping across distributed systems, GenAI voice platforms, YOLOv8 computer vision, 3D WebGL experiences, ServiceNow scoped apps, and hackathon prototypes.',
    skills: ['Python', 'TypeScript', 'Next.js', 'FastAPI', 'Docker', 'AWS'],
    verifyLink: 'https://github.com/Soumyadip-2004499',
    accent: '#818CF8',
    metric: '18+ REPOS',
  },
];
