/** Data powering the interactive Role Fit Analyzer for recruiters and hiring managers */

export interface RoleOption {
  id: string;
  title: string;
  subtitle: string;
  baseMatch: number;
  evidence: string[];
}

export interface IndustryOption {
  id: string;
  label: string;
  matchBoost: number;
  note: string;
}

export interface RequirementOption {
  id: string;
  title: string;
  description: string;
  weight: number;
  category: 'Leadership' | 'Analytics' | 'Operations' | 'Commercial';
  evidence: string;
}

export interface WorkSetupOption {
  id: string;
  label: string;
  matchBoost: number;
  note: string;
}

export const roleOptions: RoleOption[] = [
  {
    id: 'sales-supervisor',
    title: 'Sales Supervisor',
    subtitle: 'Own a sales or sales-admin team and its daily performance',
    baseMatch: 96,
    evidence: [
      'Sales Admin Supervisor at Century Pacific Food Inc. (2020–2022)',
      'Retail Sales Supervisor at Top Juice Macquarie, Australia (2024–2025)',
      'Diploma in Advanced Leadership and Management',
    ],
  },
  {
    id: 'sales-ops',
    title: 'Sales Operations / Admin Supervisor',
    subtitle: 'Run order-to-delivery, documentation, approvals and reporting',
    baseMatch: 97,
    evidence: [
      '8 years across sales administration and operations',
      'Currently owns transaction support for an entire internal sales network',
      'Maintains sales records, tracking tools and approval workflows',
    ],
  },
  {
    id: 'sales-analyst',
    title: 'Sales Analyst / Reporting Specialist',
    subtitle: 'Convert sales data into performance and conversion insight',
    baseMatch: 92,
    evidence: [
      'Power BI and advanced Excel for business analytics and visualisation',
      'Transformed raw sales data into actionable insight at Century Pacific Food',
      'Prepares performance, productivity and conversion reports for management',
    ],
  },
  {
    id: 'account-manager',
    title: 'Key Account / B2B Sales Manager',
    subtitle: 'Grow and defend revenue across named business accounts',
    baseMatch: 88,
    evidence: [
      'B2B sales, client relationship management and negotiation experience',
      'Supplier negotiation background from procurement at Technowise 360',
      'Trade promotion execution with Logistics and Marketing',
    ],
  },
  {
    id: 'retail-manager',
    title: 'Retail Store / Branch Manager',
    subtitle: 'Full accountability for a store’s people, stock and targets',
    baseMatch: 90,
    evidence: [
      'Supervised daily retail operations for a franchise in NSW, Australia',
      'Inventory management and sales performance monitoring',
      'Trained and mentored frontline staff on service and efficiency',
    ],
  },
];

export const industryOptions: IndustryOption[] = [
  { id: 'fmcg', label: 'FMCG / Food & Beverage', matchBoost: 6, note: '4 years at Century Pacific Food Inc.' },
  { id: 'realestate', label: 'Real Estate / Property', matchBoost: 6, note: 'Currently at Pacifica Homes Development Corp.' },
  { id: 'retail', label: 'Retail / Franchise', matchBoost: 5, note: 'Retail Sales Supervisor in NSW, Australia' },
  { id: 'distribution', label: 'Distribution / Supply Chain', matchBoost: 5, note: 'Procurement and inventory optimisation experience' },
  { id: 'other', label: 'Other Industry', matchBoost: 2, note: 'Proven track record adapting across 4 industries' },
];

export const requirementOptions: RequirementOption[] = [
  {
    id: 'team-lead',
    title: 'Supervise & develop a team',
    description: 'Training, mentoring, rostering and holding staff to targets',
    weight: 10,
    category: 'Leadership',
    evidence: 'Led a team of sales administrators and mentored retail frontline staff',
  },
  {
    id: 'reporting',
    title: 'Sales reporting to management',
    description: 'Performance, productivity and conversion reporting cadence',
    weight: 10,
    category: 'Analytics',
    evidence: 'Prepares and presents sales and conversion reports for management review',
  },
  {
    id: 'powerbi',
    title: 'Power BI / Excel dashboards',
    description: 'Business analytics and data visualisation capability',
    weight: 9,
    category: 'Analytics',
    evidence: 'Business Analytics & Data Visualisation using Power BI and Excel',
  },
  {
    id: 'order-processing',
    title: 'Order processing & documentation',
    description: 'Order-to-delivery accuracy, approvals and record keeping',
    weight: 10,
    category: 'Operations',
    evidence: 'Managed customer orders, delivery coordination and transaction records',
  },
  {
    id: 'inventory',
    title: 'Inventory & stock control',
    description: 'Stock accuracy, wastage control and supply availability',
    weight: 8,
    category: 'Operations',
    evidence: 'Inventory management in retail plus inventory optimisation in procurement',
  },
  {
    id: 'b2b',
    title: 'B2B selling & negotiation',
    description: 'Client relationships, opportunity identification and deal closing',
    weight: 9,
    category: 'Commercial',
    evidence: 'B2B sales, client relationship management and supplier negotiation',
  },
  {
    id: 'lead-gen',
    title: 'Lead generation & campaigns',
    description: 'Pipeline support, promotions, site visits and open houses',
    weight: 8,
    category: 'Commercial',
    evidence: 'Assists lead generation and runs logistics for site visits and campaigns',
  },
  {
    id: 'cross-dept',
    title: 'Cross-department coordination',
    description: 'Working across Finance, Marketing, Logistics and Documentation',
    weight: 9,
    category: 'Leadership',
    evidence: 'Liaison across Documentation, Finance, Marketing and Logistics teams',
  },
];

export const workSetupOptions: WorkSetupOption[] = [
  { id: 'onsite-ph', label: 'On-site — Philippines', matchBoost: 5, note: 'Based in Angeles City, Pampanga' },
  { id: 'relocate', label: 'On-site — Requires relocation', matchBoost: 4, note: 'Open to relocation; previously lived and worked in NSW, Australia' },
  { id: 'hybrid', label: 'Hybrid', matchBoost: 4, note: 'Comfortable splitting between office and remote delivery' },
  { id: 'remote', label: 'Fully remote', matchBoost: 3, note: 'PHT / UTC+8 with flexibility for AU, US and EU shifts' },
];
