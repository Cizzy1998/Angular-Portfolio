// Case studies. Each one becomes a page at /work/<slug>, prerendered at build time.
// Keep client names, figures and screenshots out unless your employer has cleared them.

export interface CaseStudy {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  role: string;
  stack: string[];
  year: string;
  problem: string;
  approach: string[];
  decisions: { title: string; body: string }[];
  outcome: string;
  learned: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'maternity-benefit',
    title: 'Maternity Benefit module',
    kicker: 'Designed and built end to end',
    summary:
      'A five-step wizard and API that lets payroll teams set up statutory maternity benefits, designed and then built with an AI coding agent.',
    role: 'Product owner, designer and AI-assisted developer',
    stack: ['Angular', '.NET', 'SQL Server', 'Claude Code', 'Figma'],
    year: '2026',
    problem:
      'Payroll teams handled maternity benefits by hand, outside the system. The rules depend on employee history, salary differentials and deduction schedules, so mistakes were easy and expensive to fix.',
    approach: [
      'Mapped the statutory rules and the edge cases with the client-facing team before designing anything.',
      'Designed a five-step wizard so each decision is made once, in order, with the totals visible at the end.',
      'Settled the API contract with the lead developer, then built the UI against mock data.',
      'Built the API and UI with Claude Code, file by file, testing after each step.',
    ],
    decisions: [
      {
        title: 'The system proposes, the user confirms',
        body: 'Instead of hard-coding every deduction setting, the system proposes the deduction months and the user confirms them. Settings it cannot handle become documented limitations, not bugs.',
      },
      {
        title: 'Simpler tables',
        body: 'The first schema mirrored the paperwork. I reshaped it around what payroll actually reads, which cut joins and made history easier to audit.',
      },
      {
        title: 'Phased scope',
        body: 'Phase 1 covers the common path. Rare cases are written down and deferred, so the release did not wait on them.',
      },
    ],
    outcome:
      'The module (API and UI) is merged to the production branch. Payroll teams set up a maternity benefit in one guided flow instead of spreadsheets and manual adjustments.',
    learned:
      'Designing and building the same feature removes the hand-off gap. The empty, loading and error states shipped on day one because the designer was also the one writing the code.',
  },
  {
    slug: 'distribution-run',
    title: 'Distribution Run',
    kicker: 'Turning repeated requests into a reusable module',
    summary:
      'Clients kept asking for one-off ways to distribute benefits. I replaced them with one configurable module, and simplified its rules on the way.',
    role: 'Product owner, data designer and AI-assisted developer',
    stack: ['Angular', '.NET', 'SQL Server', 'Claude Code'],
    year: '2026',
    problem:
      'Different clients asked for different ways to split benefits across employees. Each request looked custom, but they were the same problem with different rules.',
    approach: [
      'Grouped the requests and found the shared shape: a pool of value, a set of conditions, and a rounding rule.',
      'Designed the tables for runs and templates, with history read from snapshots rather than live templates.',
      'Built the module with Claude Code and reviewed every change before merge.',
    ],
    decisions: [
      {
        title: 'Flat rules over a tree',
        body: 'The first design was a multi-level tree that tracked employee movement. I replaced it with flat AND-ed conditions and template pools. It is easier to explain to clients and easier to test.',
      },
      {
        title: 'Snapshots for history',
        body: 'A past run must never change when someone edits a template. Runs store a snapshot of the rules they used.',
      },
      {
        title: 'Fair rounding',
        body: 'Splitting money leaves remainders. The module uses largest-remainder rounding with a consistent tie-break so totals always match.',
      },
    ],
    outcome:
      'One module now covers requests that would otherwise have been separate custom builds. New clients configure it instead of waiting for development.',
    learned:
      'Cutting complexity is a design decision. The flat model lost almost nothing clients needed and removed most of the ways it could break.',
  },
  {
    slug: 'outstanding-balance',
    title: 'The loan balance that would not reach zero',
    kicker: 'Root-cause investigation',
    summary:
      'Employees were being charged a loan deduction twice. I traced it to two separate causes and fixed the real one, not the symptom.',
    role: 'Investigator',
    stack: ['.NET', 'Entity Framework', 'SQL Server', 'Claude Code'],
    year: '2026',
    problem:
      'Some employees had loan deductions taken again after their loan should have been fully paid. Support could reverse the charges, but the cause was unknown, so it kept happening.',
    approach: [
      'Reproduced the issue from production data and audit records instead of guessing.',
      'Tested the obvious theory, concurrent payroll runs, against audit timestamps. The runs were 18 days apart, so it was ruled out.',
      'Followed the balance through each layer until the failing one was isolated.',
    ],
    decisions: [
      {
        title: 'A ruled-out theory is progress',
        body: 'Proving it was not a race condition narrowed the search to how the balance was stored and updated.',
      },
      {
        title: 'The real cause was a number',
        body: 'The balance sat at 0.00000000000045, not zero, because of how fractional numbers were stored. A "greater than zero" check kept passing.',
      },
      {
        title: 'Fix the cause, ticket the rest',
        body: 'The fix addressed how money is stored and compared. Other issues found along the way got their own tickets instead of growing the change.',
      },
    ],
    outcome:
      'The duplicate deductions stopped, and the team now has a written rule: money is stored as decimal, never as floating point.',
    learned:
      'Confirm the root cause before writing code. It is slower on day one and much faster by the end of the week.',
  },
];
