// All site text lives here. Edit, commit, push — the site redeploys automatically.

export const profile = {
  name: 'Kaining Chuang',
  title: 'Operations & Supply Chain Analytics',
  line: 'MSc Operations, Project and Supply Chain Management · The University of Manchester',
  email: 'kaining2003323@gmail.com',
  linkedin: '', // paste your LinkedIn URL to show the button
  cv: '', // put a PDF in /public and set its filename to show the button
  // Put your photo in /public (e.g. photo.jpg, portrait 4:5) and set the filename here
  photo: 'photo.jpg',
  location: 'Manchester, UK',
  pitch: 'I turn fragmented operations data into tools supply teams actually use.',
  // At-a-glance facts on the cover
  facts: [
    ['Now', 'MSc Operations, Project & Supply Chain Mgmt', 'University of Manchester · 2026–27'],
    ['Latest', 'Intern – Supply Manager, FE ISM', 'Micron Technology · 2026'],
    ['Toolkit', 'Celonis · Python · SQL · Power BI', 'MRP · Safety stock · WoS'],
    ['Open to', '2027 graduate roles', 'Supply chain · Operations · Planning'],
  ],
  headline: [
    ['900+', 'materials in one risk view'],
    ['−98%', 'manual reporting time'],
    ['100%', 'pilot adoption'],
  ],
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
    { label: 'Micron', sub: 'Intern – Supply Manager', from: 2026.5, to: 2026.67, kind: 'work' },
    { label: 'FORA Care', sub: 'Data & Ops Intern', from: 2025.42, to: 2025.75, kind: 'work' },
    { label: 'NTHU Industry Project', sub: 'Project Lead', from: 2023.67, to: 2024.5, kind: 'work' },
    { label: 'Fudan University', sub: 'Research', from: 2023.42, to: 2023.67, kind: 'work' },
    { label: 'NTHU', sub: 'BA Economics', from: 2021.67, to: 2025.92, kind: 'edu' },
  ],
}

export const projects = [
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

// Micron case study — method only. Chart data is ILLUSTRATIVE (real data is confidential).
export const caseStudy = {
  org: 'Micron Technology · Intern – Supply Manager, FE ISM · Taiwan · 2026',
  title: 'Material Risk Dashboard',
  summary: 'From fragmented shortage signals to one shared, forward-looking risk view in Celonis.',
  questions: [
    ['Identify', 'Which materials are at risk?'],
    ['Prioritise', 'How severe is the risk?'],
    ['Investigate', 'Where does it come from?'],
  ],
  steps: ['Understand', 'Consolidate', 'Define', 'Build', 'Validate'],
  bands: [
    { name: 'Critical', rule: 'WoS < 0', from: -4, to: 0 },
    { name: 'High', rule: '0 – 4', from: 0, to: 4 },
    { name: 'Medium', rule: '4 – 8', from: 4, to: 8 },
    { name: 'Low', rule: 'WoS ≥ 8', from: 8, to: 12 },
  ],
  weeks: ['W33', 'W34', 'W35', 'W36', 'W37', 'W38', 'W39', 'W40'],
  scenarios: [
    { name: 'Plant A', verdict: 'Getting worse', note: 'Falls every week and turns negative — no incoming supply.', action: 'Confirm incoming shipments and the supply plan before it becomes a shortage.', wos: [5.8, 4.9, 3.9, 2.8, 1.9, 0.8, -0.6, -1.7] },
    { name: 'Plant B', verdict: 'Getting better', note: 'Incoming supply lands and lifts it into the low-risk band.', action: 'No action yet — watch how long the supply lasts.', wos: [2.6, 9.4, 9.0, 8.7, 8.5, 8.3, 8.6, 8.9] },
    { name: 'Plant C', verdict: 'Better, then worse', note: 'A delivery lifts it briefly, then it slides back below zero.', action: 'Supply helps but is not enough — review the overall supply plan.', wos: [1.2, 4.6, 3.6, 2.5, 1.5, 0.4, -0.8, -1.9] },
  ],
  // How a supply manager narrows the population (widths are illustrative)
  drill: [
    { step: 'All materials in scope', hint: 'False alerts off by default, one filter away', w: 100 },
    { step: 'Filter to my fab', hint: 'KPIs, heat map and reasons update together', w: 64 },
    { step: 'High risk or negative within 4 weeks', hint: 'What needs attention first', w: 36 },
    { step: 'Click one reason code', hint: 'The materials to act on, as a group', w: 16 },
  ],
  challenge: {
    title: 'When the numbers did not match',
    text: 'Weeks of Supply in Celonis disagreed with the existing Tableau report. A line-by-line check with the Celonis specialist showed the logic was right — the gap was data refresh timing.',
  },
  outcome: 'From reactive to proactive: one population, one definition of “urgent”, and investigation that starts immediately.',
  link: { label: 'Public mockup', href: 'https://kainingc-zip.github.io/wos-risk-dashboard-celonis/' },
}
