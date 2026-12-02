// ─────────────────────────────────────────────────────────────
//  All site text lives here. Edit this file, push, and the site
//  rebuilds automatically (GitHub Actions → GitHub Pages).
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Kelly Chuang',
  fullName: 'Kai-Ning (Kelly) Chuang',
  role: 'Supply Chain & Digital Operations',
  location: 'Manchester, UK',
  status: 'Open to 2027 graduate & internship roles in operations and supply chain',
  headline: ['Turning messy', 'operations data', 'into decisions.'],
  intro:
    'MSc Operations, Project and Supply Chain Management student at the University of Manchester, with an Economics background and hands-on semiconductor supply experience at Micron. I diagnose operational problems with data, then design, test and roll out practical tools with the people who use them.',
  email: 'kaining2003323@gmail.com',
  // Paste your LinkedIn profile URL here (leave '' to hide the button)
  linkedin: '',
  github: 'https://github.com/kainingC-zip',
  // Put your CV in /public and set its filename here (leave '' to hide the button)
  cv: '',
}

export const metrics = [
  { value: '900+', label: 'materials tracked in one weekly risk view', where: 'Micron · Celonis' },
  { value: '98%', label: 'less manual reporting time (4 h → 5 min)', where: 'FORA Care · Python' },
  { value: '99%+', label: 'inventory accuracy through peak demand', where: 'FORA Care · SQL' },
  { value: '100%', label: 'user adoption within a 3-day pilot', where: 'NTHU · Power BI' },
]

export const experience = [
  {
    company: 'Micron Technology',
    role: 'Front-End Inbound Supply Management (ISM) Intern',
    place: 'Taiwan',
    period: 'Jul 2026 – Aug 2026',
    summary:
      'Shortage-risk data was spread across four systems with no end-to-end view. I built the view.',
    points: [
      'Diagnosed the material-shortage process through a warehouse walk-through and cross-functional sessions — pinpointing fragmented data, no end-to-end visibility and inconsistent prioritisation.',
      'Designed and built a Global Material Risk Dashboard in Celonis: one weekly view of 900+ materials, drill-downs by material, risk reason, fab and plant.',
      'Defined a standard Weeks-of-Supply risk classification across sites, added 4-week forward-looking alerts and filtered out four false-alert scenarios by default.',
      'Ran daily supply operations: MRP, safety stock, ROP and lead-time parameters, forecasts, supplier expediting and root-cause analysis on shortages.',
    ],
    tags: ['Celonis', 'Process Mining', 'MRP', 'WoS', 'Root-Cause Analysis'],
  },
  {
    company: 'FORA Care',
    role: 'Data Analytics & Business Operations Intern',
    place: 'Taiwan',
    period: 'Jun 2025 – Sep 2025',
    summary: 'Replaced a 4-hour manual reconciliation with a 5-minute automated pipeline.',
    points: [
      'Engineered a Python pipeline to sync multi-region financial reports with Amazon FBA data — cutting processing time by 98%.',
      'Refined SQL pipelines for regional sales forecasting and capacity planning, sustaining 99%+ inventory accuracy during peak demand.',
      'Ran UAT on every script to guarantee 100% data integrity across currency conversion and tax checks.',
    ],
    tags: ['Python', 'Pandas', 'SQL', 'Amazon FBA', 'UAT'],
  },
  {
    company: 'National Tsing Hua University',
    role: 'Industry Digital Transformation — Project Lead',
    place: 'Taiwan',
    period: 'Sep 2023 – Jun 2024',
    summary: 'Led a team that gave a textile manufacturer its first clear inventory-risk signal.',
    points: [
      'Diagnosed textile supply chain bottlenecks and delivered a Power BI “Traffic Light” dashboard through iterative development.',
      'Consolidated fragmented data silos into one central repository for inventory-risk and restocking signals.',
      'Reached 100% user adoption within a 3-day pilot; won 1st Prize at the Industry Project Fundraising Presentation Competition.',
    ],
    tags: ['Power BI', 'DAX', 'Agile', 'Stakeholder Mgmt'],
  },
]

// category: used by the filter chips on the Projects section
export const projects = [
  {
    title: 'Global Material Risk Dashboard',
    org: 'Micron Technology',
    category: 'Process Mining',
    visual: 'heatmap',
    problem: 'Shortage risk lived in four systems; planners prioritised inconsistently.',
    outcome: 'One weekly WoS view of 900+ materials with forward-looking alerts and false-alert filtering.',
    stack: ['Celonis', 'PQL', 'WoS logic'],
    link: { label: 'View public mockup', href: 'https://kainingc-zip.github.io/wos-risk-dashboard-celonis/' },
    note: 'Mockup uses fake data — the production version is internal.',
    featured: true,
  },
  {
    title: 'FBA Reconciliation Pipeline',
    org: 'FORA Care',
    category: 'Automation',
    visual: 'pipeline',
    problem: 'Multi-region finance reports were reconciled against Amazon FBA data by hand.',
    outcome: 'Automated pipeline: 4 hours → 5 minutes, with UAT-verified data integrity.',
    stack: ['Python', 'Pandas', 'SQL', 'Google Colab'],
  },
  {
    title: '“Traffic Light” Inventory Dashboard',
    org: 'NTHU × textile manufacturer',
    category: 'Visualisation',
    visual: 'traffic',
    problem: 'A manufacturer had no single signal for inventory risk or restocking.',
    outcome: '100% adoption in a 3-day pilot · 1st Prize, Industry Project Competition 2024.',
    stack: ['Power BI', 'DAX', 'Dashboard UX'],
  },
  {
    title: 'Cross-Border Supply Chain Optimisation',
    org: 'Fudan University research',
    category: 'Quantitative',
    visual: 'breakeven',
    problem: 'When does overseas warehousing beat direct shipping for cross-border e-commerce?',
    outcome: 'Profit-maximisation model with lead-time sensitivity analysis to find break-even points.',
    stack: ['Economic modelling', 'Excel Solver', 'Sensitivity analysis'],
    link: { label: 'Read the report', href: 'https://reurl.cc/8bXQYo' },
  },
  {
    title: 'Study-Abroad Expense Tracker',
    org: 'Personal build',
    category: 'Automation',
    visual: 'phone',
    problem: 'Tracking spending across three cards and three funding sources while studying in the UK.',
    outcome: 'Phone-first web app with cloud sync, live GBP→TWD rates and a bilingual PDF report.',
    stack: ['JavaScript', 'Firebase', 'Live FX API'],
  },
]

export const skills = [
  {
    group: 'Data & Analytics',
    items: ['Python (Pandas, NumPy)', 'SQL', 'Excel (VBA / Solver)', 'Power BI (DAX)', 'Tableau', 'Celonis'],
  },
  {
    group: 'Operations & Supply Chain',
    items: ['MRP', 'Safety Stock & ROP', 'Forecast Management', 'Supplier Expediting', 'Root-Cause Analysis', 'KPI Tracking'],
  },
  {
    group: 'Ways of Working',
    items: ['Agile Practices', 'User Acceptance Testing', 'Stakeholder Management', 'Requirements → Docs'],
  },
  {
    group: 'Languages',
    items: ['English (TOEFL 100)', 'Mandarin (Native)'],
  },
]

export const education = [
  {
    school: 'The University of Manchester',
    degree: 'MSc Operations, Project and Supply Chain Management',
    place: 'Manchester, UK',
    period: 'Sep 2026 – Sep 2027',
    detail: 'Operations strategy · Project management · Supply chain analytics',
  },
  {
    school: 'National Tsing Hua University',
    degree: 'BA Economics',
    place: 'Hsinchu, Taiwan',
    period: 'Sep 2021 – Dec 2025',
    detail: 'Supply Chain Management · Big Data Analysis · International Economics · Statistics · Corporate Finance',
  },
]

export const recognition = [
  { rank: '1st', title: 'Industry Project Fundraising Presentation Competition', year: '2024', detail: 'For the “Traffic Light” Power BI digital-transformation strategy.' },
  { rank: '2nd', title: 'National Securities Investment Competition', year: '', detail: 'Macro and industry trend analysis with portfolio optimisation.' },
]

export const volunteering = [
  { title: 'International Student Ambassador', org: 'Global Student Affairs, NTHU', period: '2024 – 2025' },
  { title: 'Global Corporate Sustainability Forum', org: 'Volunteer', period: '2024' },
]
