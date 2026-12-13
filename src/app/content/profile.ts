// Everything on the site that is "about you" lives here.
// Edit this file to change the text; no component code needs to change.

export const profile = {
  name: 'Francis Biasbas',
  role: 'Product Engineer',
  location: 'Manila, Philippines',
  headline: 'I turn client requests into software that ships.',
  intro:
    'Tribe Lead and Product Owner for six payroll and compliance apps at Cognitif Inc. ' +
    'I started as a UI/UX designer, and now I take features from the first client conversation ' +
    'to merged code, directing AI coding agents across Angular, .NET and SQL Server.',
  openTo: ['Forward Deployed Engineer', 'Senior Product / UI/UX Designer'],
  links: {
    linkedin: 'https://www.linkedin.com/in/francis-biasbas-20a749212/',
    github: 'https://github.com/Cizzy1998',
    // Add a public email address if you want one on the site, e.g. 'hello@yourdomain.com'.
    email: '',
    // Put your exported resume at public/resume.pdf and set this to '/resume.pdf'.
    resume: '',
  },
  siteUrl: 'https://angular-portfolio.vercel.app',
};

export interface ApproachStep {
  title: string;
  body: string;
}

export const approach: ApproachStep[] = [
  {
    title: 'Find the real problem',
    body: 'A client request is a symptom. I confirm the current behaviour and the root cause before anyone writes code.',
  },
  {
    title: 'Define done first',
    body: 'Acceptance criteria and data contracts are settled with the lead developer before the build starts.',
  },
  {
    title: 'Design the experience',
    body: 'Flows, empty states, loading and error states are part of the feature, not polish for later.',
  },
  {
    title: 'Build with AI agents',
    body: 'I direct Claude Code across the stack, on mock data first, then live endpoints, in small reviewable steps.',
  },
  {
    title: 'Verify before it ships',
    body: 'Every change is tested step by step and kept in focused merge requests. If something lands wrong, it gets reverted cleanly.',
  },
  {
    title: 'Ship in phases',
    body: 'MVP first, with deferred items and known limitations written down, then iterate on what clients actually use.',
  },
];

export interface Role {
  title: string;
  company: string;
  period: string;
  summary: string;
}

export const experience: Role[] = [
  {
    title: 'Tribe Lead and Tribe UI/UX Designer, Compensation & Compliance',
    company: 'Cognitif Inc. (Empleyado)',
    period: 'Oct 2025 – Present',
    summary:
      'Lead a 9-person tribe and act as product owner for Payroll, Payslip, Annualization, Travel & Expense, Accounting and Claims. Build features end to end as an AI-assisted full-stack developer.',
  },
  {
    title: 'UI/UX Lead',
    company: 'Cognitif Inc.',
    period: 'Oct 2025 – Feb 2026',
    summary:
      'Created version 3 of the company design system and led design through a restructuring, then handed it to a successor.',
  },
  {
    title: 'UI/UX Designer',
    company: 'Cognitif Inc.',
    period: 'Apr 2024 – Oct 2025',
    summary:
      'Designed flows and interfaces for HR and payroll web apps: Loan Monitoring dashboard, Maternity Benefit wizard, Travel & Expense reports.',
  },
  {
    title: 'Career transition: self-directed upskilling',
    company: 'UI/UX design, Figma, HTML, CSS, JavaScript',
    period: 'Sep 2023 – Apr 2024',
    summary: 'Moved from architecture and property management into software product design.',
  },
  {
    title: 'Property Manager and Management Trainee',
    company: 'Ayala Property Management Corporation',
    period: 'Apr 2021 – Sep 2023',
    summary:
      'Main point of contact for residents, owners and principals. Two years of front-line client service and compliance work.',
  },
  {
    title: 'BS Architecture',
    company: 'University of Santo Tomas',
    period: '2015 – 2020',
    summary: 'Where I learned to design for people inside real constraints.',
  },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    label: 'Forward deployed',
    items: [
      'Problem discovery',
      'Acceptance criteria',
      'Stakeholder communication',
      'Rapid prototyping',
      'Post-launch iteration',
    ],
  },
  {
    label: 'AI-assisted engineering',
    items: ['Claude Code', 'Agentic workflows', 'Task scoping', 'Reviewing AI-written code'],
  },
  {
    label: 'Stack',
    items: [
      'Angular',
      'TypeScript',
      'C# / .NET',
      'Entity Framework',
      'SQL Server',
      'REST APIs',
      'Git & CI/CD',
    ],
  },
  {
    label: 'Product & design',
    items: ['UI/UX design', 'Figma', 'Design systems', 'UX writing', 'Data modelling & ERDs'],
  },
  {
    label: 'Domain',
    items: [
      'Philippine payroll',
      'BIR 2316 & annualization',
      'SSS, Pag-IBIG',
      'Final pay',
      'Bank files',
    ],
  },
];
