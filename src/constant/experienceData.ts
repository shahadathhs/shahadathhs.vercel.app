export interface TimelineEntry {
  title: string;
  company: string;
  link: { label: string; href: string };
  location: string;
  designation: string;
  responsibilities: string[];
}

export const experienceData: TimelineEntry[] = [
  {
    title: 'Feb 2026 - Present',
    company: 'Digital Pylot',
    link: { label: 'digitalpylot.com', href: 'https://digitalpylot.com' },
    location: 'Dhaka, Bangladesh · On-site',
    designation: 'Back End Developer',
    responsibilities: [
      'Helped build an AI assistant for a large CRM platform. It answers from the platform’s own knowledge, respects what each user may see, calls tools, reads documents and sorts email.',
      'Worked on a service that takes a new customer site from domain to deployment.',
      'Built a fully customizable CMS and client portal, where admins change branding, layouts, pages and content without touching code.',
      'Fix and extend services across the platform, from notifications to configuration and leads, with REST APIs on PostgreSQL and MongoDB.',
      'Look after the Linux servers: Nginx, SSL, CI/CD and monitoring.',
    ],
  },
  {
    title: 'Jul 2025 - Feb 2026',
    company: 'Softvence Agency',
    link: { label: 'softvence.agency', href: 'https://softvence.agency' },
    location: 'Dhaka, Bangladesh · On-site',
    designation: 'Back End Developer',
    responsibilities: [
      'Built a payment engine with subscriptions, promo codes and rule-based automated payouts.',
      'Built real-time tracking for several kinds of user at once, with live location, chat, and routing that adapts to the weather.',
      'Built HR software covering attendance, shifts, payroll, projects, surveys and team chat.',
      'Shipped AI for hiring: candidate evaluation, interview generation and analytics.',
      'Added video lessons and one-to-one audio and video calls to a training platform.',
      'Took client projects from database to deployment: PostgreSQL, Redis caching, AWS EC2 and S3, and monitoring.',
    ],
  },
  {
    title: 'Aug 2024 - Apr 2025',
    company: 'Monster Studio',
    link: {
      label: 'Monster Studio on Facebook',
      href: 'https://web.facebook.com/MonsterStudioHQ',
    },
    location: 'Chattogram, Bangladesh · On-site',
    designation: 'Web Developer',
    responsibilities: [
      'Started with automated tests for MERN apps, frontend and backend, using Jest, Vitest and Cypress.',
      'Shipped features across a monorepo of 20+ production web tools, responsive, fast and built for search.',
      'Added AI to those tools: suggestions from a topic, and a document assistant that extracts, analyses and answers.',
      'Built the CMS behind their blogs and branding, and workflow tools for video creators, connected to APIs like YouTube.',
      'Led a frontend team through code reviews and task coordination.',
    ],
  },
];
