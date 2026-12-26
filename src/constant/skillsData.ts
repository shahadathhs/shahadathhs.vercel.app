import {
  Code2,
  Server,
  Database,
  LayoutDashboard,
  Cloud,
  Radio,
  BrainCircuit,
  ShieldCheck,
} from 'lucide-react';

export type Skill = {
  title: string;
  /** What it is used for, in one line. */
  summary: string;
  description: string[];
  icon: typeof Code2;
};

export const skills: Skill[] = [
  {
    title: 'Languages',
    summary:
      'TypeScript first, with Python for AI, automation and FastAPI services.',
    description: ['TypeScript', 'JavaScript (ES6+)', 'Python'],
    icon: Code2,
  },
  {
    title: 'Backend',
    summary:
      'NestJS for real-time and modular services, FastAPI for AI and async work.',
    description: ['Node.js', 'NestJS', 'FastAPI', 'Express.js'],
    icon: Server,
  },
  {
    title: 'AI & LLM',
    summary:
      'RAG chatbots, tool calling and document search in production, on local or hosted models.',
    description: [
      'OpenAI API',
      'Ollama',
      'RAG',
      'Tool Calling',
      'Vector Search',
    ],
    icon: BrainCircuit,
  },
  {
    title: 'Frontend',
    summary: 'Product sites and dashboards, built against the APIs I design.',
    description: ['React', 'Next.js'],
    icon: LayoutDashboard,
  },
  {
    title: 'Data Layer',
    summary:
      'A store that suits each job, with typed access through Prisma and Drizzle.',
    description: [
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Prisma',
      'Drizzle',
      'Mongoose',
    ],
    icon: Database,
  },
  {
    title: 'Realtime',
    summary:
      'Live streaming from RTMP to HLS, chat and signaling, and background queues.',
    description: ['Socket.IO', 'WebRTC', 'BullMQ', 'Redis Pub/Sub', 'mediamtx'],
    icon: Radio,
  },
  {
    title: 'Cloud & DevOps',
    summary:
      'Containers shipped through CI/CD and run behind a reverse proxy on Linux.',
    description: [
      'Docker',
      'AWS (EC2, S3)',
      'Nginx',
      'Caddy',
      'GitHub Actions',
    ],
    icon: Cloud,
  },
  {
    title: 'Security & Auth',
    summary:
      'Token and Google sign-in, one-time codes and role-based access, shipped to production.',
    description: ['JWT', 'OAuth 2.0', '2FA & OTP', 'RBAC'],
    icon: ShieldCheck,
  },
];
