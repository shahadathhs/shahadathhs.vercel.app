export interface TimelineEntry {
  /** Dates. */
  title: string;
  company: string;
  location: string;
  designation: string;
  /** One line, for the home page. */
  summary: string;
  responsibilities: string[];
}

export const experienceData: TimelineEntry[] = [
  {
    title: 'Feb 2026 - Present',
    company: 'Digital Pylot',
    location: 'Dhaka, Bangladesh',
    designation: 'Back End Developer',
    summary: 'Backend services, AI features and servers for a CRM platform.',
    responsibilities: [
      'Build backend services for a CRM and CMS platform in Node.js and FastAPI, on PostgreSQL and MongoDB.',
      'Shipped a RAG chatbot with tool calling and document retrieval, from backend to deployment.',
      'Built a CMS where admins change themes, layouts and pages without a code change.',
      'Set up and run production on Linux: Nginx, SSL, Docker, CI/CD and monitoring.',
    ],
  },
  {
    title: 'Jul 2025 - Feb 2026',
    company: 'Softvence Agency',
    location: 'Dhaka, Bangladesh',
    designation: 'Back End Developer',
    summary: 'A payment engine, live logistics tracking and payroll.',
    responsibilities: [
      'Built the payment engine: subscriptions, promo codes and rule-based automated payouts.',
      'Built real-time logistics tracking with multi-party routing that adapts to weather.',
      'Built scheduling, clock-in and payroll workflows that work across time zones.',
      'Worked directly with clients to turn requirements into features and trace production issues.',
    ],
  },
  {
    title: 'Aug 2024 - Apr 2025',
    company: 'Monster Studio',
    location: 'Chattogram, Bangladesh',
    designation: 'Web Developer',
    summary: 'Features across a monorepo of 20+ production websites.',
    responsibilities: [
      'Built and maintained features across a monorepo of 20+ production websites.',
      'Built a document assistant that answers from retrieved content.',
      'Built CMS features and internal tools on third-party APIs, including YouTube.',
      'Led code reviews for the frontend team and added automated tests.',
    ],
  },
];
