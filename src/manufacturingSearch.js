export const factoryQuestions = [
  {
    question: 'How can an SME start digital transformation with legacy machines?',
    answer: 'Start with one recurring loss on one line. Match job cards and shift notes to machine stops, then ask operators to check the causes. Add monitoring where the records leave gaps.',
  },
  {
    question: 'Do we need an ERP or MES to improve traceability?',
    answer: 'You can start with a shared batch or job number across material receipts, production records and inspection results. If you use an ERP or MES, its exports can help connect those records.',
  },
  {
    question: 'How can industrial AI help reduce scrap?',
    answer: 'Compare process readings with past inspection results to identify patterns that precede defects. Operators can check a flagged batch early and measure scrap per tonne before and after the trial.',
  },
  {
    question: 'When is a digital twin useful for production planning?',
    answer: 'A digital twin can test alternative routes when a machine stops. With reliable cycle times, machine availability and staffing data, planners can compare delivery dates and overtime before changing the schedule.',
  },
];

export const transformationService = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': 'https://www.inshira.co.uk/advanced-manufacturing/#service',
  url: 'https://www.inshira.co.uk/advanced-manufacturing/',
  name: 'Digital transformation for SME manufacturers',
  provider: { '@type': 'Organization', name: 'Inshira Technologies', url: 'https://www.inshira.co.uk/' },
  serviceType: 'Manufacturing digital transformation',
  description: 'Inshira helps SME manufacturers assess production data, test industrial AI on one workflow and roll out improvements in machine monitoring, quality and traceability.',
};

export const manufacturingPages = {
  projects: {
    title: 'Inshira Future Labs | Industrial AI tools in development',
    description: 'Explore industrial AI tools in development for material waste, downtime, energy use, batch traceability and Digital Product Passports (DPP).',
  },
  'solutions/plant-managers': {
    title: 'Production Downtime and Shift Planning | Inshira',
    description: 'See how plant managers can use shift notes and job records to find recurring delays and test a change on the next shift.',
  },
  'solutions/ci-engineers': {
    title: 'Continuous Improvement in Manufacturing | Inshira',
    description: 'Compare similar production runs before and after a change to check whether setup time, scrap or rework fell.',
  },
  'solutions/operations-directors': {
    title: 'Manufacturing Improvement ROI | Inshira',
    description: 'Assess the business case for operational improvements by separating released capacity from cash savings and tracking actual costs.',
  },
  'advanced-manufacturing': {
    title: 'Advanced Manufacturing and Digital Transformation | Inshira',
    description: 'Explore smart machine monitoring, AI quality control, batch traceability and digital twins for SME manufacturers using legacy equipment.',
  },
  platform: {
    title: 'Industrial AI for Manufacturing Operations | Inshira',
    description: 'Connect job records and operator knowledge to identify bottlenecks, measure changeover losses and test improvements on one production line.',
  },
  solutions: {
    title: 'Reduce Factory Downtime, Scrap and Rework | Inshira',
    description: 'Find the causes of long changeovers, production queues and material waste. Prioritise factory improvements by time lost and cost.',
  },
  industries: {
    title: 'Industrial AI for Machining, Plastics and Assembly | Inshira',
    description: 'Explore production bottlenecks in CNC machining, plastics extrusion and assembly, with examples of what to trace on the shop floor.',
  },
  'case-studies': {
    title: 'Manufacturing Efficiency Case Studies | Inshira',
    description: 'Review evidence from a UK electrical manufacturer and explore examples of measuring production losses and potential efficiency gains.',
  },
  resources: {
    title: 'Industrial AI and Manufacturing Guides | Inshira Knowledge Hub',
    description: 'Read practical guides for SME manufacturers on operational intelligence, downtime analysis, material waste and factory data.',
  },
  about: {
    title: 'About Inshira | Our People, Research and Mission',
    description: 'Meet the UK team behind Inshira and explore the engineering research behind its industrial AI platform for SME manufacturers.',
  },
  contact: {
    title: 'Factory Diagnostics and Digital Transformation | Contact Inshira',
    description: 'Request a scoping call about a manufacturing diagnostic, industrial AI pilot, production traceability or digital transformation project.',
  },
};
