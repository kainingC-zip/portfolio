// All site text lives here. Edit, commit, push — the site redeploys automatically.

export const profile = {
  name: 'Kaining Chuang',
  title: 'Operations & Supply Chain Analytics',
  line: 'MSc Operations, Project and Supply Chain Management · The University of Manchester',
  email: 'kaining2003323@gmail.com',
  linkedin: '', // paste your LinkedIn URL to show the button
  cv: '', // put a PDF in /public and set its filename to show the button
  // Put your photo in /public (e.g. photo.jpg, portrait 4:5) and set the filename here
  photo: '',
}

// Four headline results, each drawn as a chart
export const impact = {
  automation: { before: 240, after: 5, unit: 'min', label: 'Report processing time', org: 'FORA Care' },
  consolidation: { sources: 4, materials: 900, label: 'Materials in one weekly risk view, from 4 systems', org: 'Micron' },
  adoption: { value: 100, days: 3, label: 'User adoption in pilot', org: 'NTHU × textile manufacturer' },
  accuracy: { value: 99, label: 'Inventory accuracy at peak', org: 'FORA Care' },
}

// Career timeline (years as decimals: 2025.5 = July 2025)
export const timeline = {
  start: 2021.5,
  end: 2027.75,
  rows: [
    { label: 'Univ. of Manchester', sub: 'MSc OPSCM', from: 2026.67, to: 2027.67, kind: 'edu' },
    { label: 'Micron', sub: 'Supply Mgmt Intern', from: 2026.5, to: 2026.67, kind: 'work' },
    { label: 'FORA Care', sub: 'Data & Ops Intern', from: 2025.42, to: 2025.75, kind: 'work' },
    { label: 'NTHU Industry Project', sub: 'Project Lead', from: 2023.67, to: 2024.5, kind: 'work' },
    { label: 'Fudan University', sub: 'Research', from: 2023.42, to: 2023.67, kind: 'work' },
    { label: 'NTHU', sub: 'BA Economics', from: 2021.67, to: 2025.92, kind: 'edu' },
  ],
}

export const projects = [
  {
    title: 'Global Material Risk Dashboard',
    org: 'Micron · Celonis',
    visual: 'heatmap',
    text: 'One weekly Weeks-of-Supply view of 900+ materials, replacing four separate systems.',
    link: { label: 'Mockup', href: 'https://kainingc-zip.github.io/wos-risk-dashboard-celonis/' },
  },
  {
    title: 'FBA Reconciliation Pipeline',
    org: 'FORA Care · Python, SQL',
    visual: 'pipeline',
    text: 'Automated multi-region finance and Amazon FBA reconciliation: 4 hours to 5 minutes.',
  },
  {
    title: 'Traffic-Light Inventory Dashboard',
    org: 'NTHU · Power BI',
    visual: 'traffic',
    text: 'Inventory-risk signals for a textile manufacturer. 1st Prize, Industry Project Competition 2024.',
  },
  {
    title: 'Cross-Border Fulfilment Model',
    org: 'Fudan University · Optimisation',
    visual: 'breakeven',
    text: 'Break-even model for direct shipping versus overseas warehousing.',
    link: { label: 'Report', href: 'https://reurl.cc/8bXQYo' },
  },
]

// Tools × where they were used (true = used there)
export const toolkit = {
  places: ['Micron', 'FORA Care', 'NTHU Project', 'Fudan'],
  tools: [
    { name: 'Celonis / Process Mining', used: [1, 0, 0, 0] },
    { name: 'MRP · Safety Stock · ROP', used: [1, 0, 0, 0] },
    { name: 'Python (Pandas)', used: [0, 1, 0, 0] },
    { name: 'SQL', used: [0, 1, 0, 0] },
    { name: 'Power BI', used: [0, 0, 1, 0] },
    { name: 'Quantitative Modelling', used: [0, 0, 0, 1] },
    { name: 'Agile Delivery', used: [1, 0, 1, 0] },
    { name: 'UAT / Validation', used: [1, 1, 0, 0] },
  ],
}
