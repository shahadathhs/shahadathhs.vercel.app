import type { LucideIcon } from 'lucide-react';
import { BrainCircuit, Cloud, Network, Workflow } from 'lucide-react';

export type AboutHighlightCard = {
  /** systemd-style unit name shown in the card header */
  service: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

/** Compact about paragraphs, shown stacked under the header. */
export const aboutParagraphs: string[] = [
  'I’m a full stack engineer with a backend focus. I like owning the whole thing: working out what to build, designing it, writing the app and the API, and running the server it lives on.',
  'Khelar Jhuli is the clearest example. It started as an idea. I built the game, the API, the website, the admin dashboard and the deployment, and I still look after all of it.',
  'At work I build the parts a business depends on: payments and automated payouts, live tracking, HR software, and customer sites that go from domain to live.',
  'AI has been part of all three of my jobs. At Digital Pylot I helped build an assistant that answers from a platform’s own knowledge, respects what each user may see, calls tools and reads documents, on local and hosted models. Before that came candidate evaluation and interview generation at Softvence, and suggestions and a document assistant at Monster Studio.',
  'If it has an endpoint, I wrote it, documented it, and probably got paged for it once. Production is the deliverable.',
];

/** One card per theme, styled as running services. */
export const aboutCards: AboutHighlightCard[] = [
  {
    service: 'ownership.service',
    title: 'End-to-end ownership',
    description:
      'Idea, design, code, deployment and the server after launch. One thread of ownership, no handoff gaps.',
    icon: Workflow,
  },
  {
    service: 'arch.service',
    title: 'Microservices & contracts',
    description:
      'Clear boundaries, strong contracts, async patterns that decouple services and absorb load. Boring architecture on purpose.',
    icon: Network,
  },
  {
    service: 'ai.service',
    title: 'AI in production',
    description:
      'RAG pipelines, tool calling, and vector search serving real users, not demos. Plus real-time tracking at product scale.',
    icon: BrainCircuit,
  },
  {
    service: 'ops.service',
    title: 'CI/CD & operations',
    description:
      'Pipelines and AWS deploys that are smooth and reversible, with monitoring that catches issues before users do.',
    icon: Cloud,
  },
];
