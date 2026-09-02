import {
  ProfileInfo,
  Project,
  CapabilityArea,
  Achievement,
  FAQItem,
  ProcessStep,
  SkillCategory,
  EducationItem,
} from '../types/portfolio';

export const defaultProfile: ProfileInfo = {
  name: 'Edgar Tuliao',
  title: 'Sales Supervisor | B2B Sales, Team Leadership & Sales Analytics',
  headline:
    'Results-driven and strategic sales professional with a proven track record in driving revenue growth, managing key accounts, and leading high-performing teams.',
  bio:
    'Expertise in B2B sales, client relationship management, and data-driven sales strategies. I combine strong analytical skills with a customer-centric approach to identify opportunities, negotiate deals, and consistently exceed sales targets across FMCG, real estate, and retail environments.',
  availabilityStatus: 'available',
  availabilityText: 'Open to Sales Supervisor & Sales Manager opportunities',
  location: 'Pasig City, Philippines',
  timezone: 'PHT / UTC+8 — flexible for AU, US & EU shifts',
  yearsExperience: 8,
  organizationsSupported: 5,
  industriesCovered: 4,
  keySystems: 'Power BI • Advanced Excel • MS Office Suite • Smartsheet',
  avatarUrl: '/images/edgar-tuliao.png',
  email: 'Edgar.tuliao19@gmail.com',
  phone: '+63 962 948 7882',
  address: 'Pasig City, Metro Manila, Philippines',
  linkedinUrl: 'https://www.linkedin.com',
  noticePeriod: 'Available on reasonable notice',
  workAuthorization: 'Filipino citizen • Prior study experience in NSW, Australia',
  openToRelocate: true,
  clientNameTarget: '',
};

export const educationData: EducationItem[] = [
  {
    school: 'Reach Community College',
    location: 'NSW, Australia',
    credential: 'Diploma in Advanced Leadership and Management',
    period: '2023 – 2024',
    focus:
      'Advanced people leadership, operational strategy, performance management, and organisational decision-making in an international business context.',
  },
  {
    school: 'Navotas Polytechnic College',
    location: 'Philippines',
    credential: 'Bachelor of Science in Business Administration — Major in Marketing',
    period: 'Graduated April 2017',
    focus:
      'Marketing strategy, consumer behaviour, market research, sales management, and business communication fundamentals.',
  },
];

/** Career history presented as in-depth case studies */
export const projectsData: Project[] = [
  {
    id: 'pacifica-homes-manager',
    title: 'Pacifica Homes Development Corporation — Sales Admin Manager (Interim)',
    subtitle:
      'Sales Admin Manager (Interim) — promoted to own sales operations, analytics, CRM data integrity, team leadership and strategic support to management.',
    clientName: 'Pacifica Homes Development Corporation (PHDC)',
    clientLogoText: 'PHDC',
    year: 'Feb 2026 – Present',
    category: 'Real Estate & Property',
    tags: [
      'Sales Operations Leadership',
      'Data Analytics & Reporting',
      'CRM & Data Management',
      'Team Leadership',
      'Strategic Planning',
    ],
    coverImage:
      'https://images.pexels.com/photos/106344/pexels-photo-106344.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    employmentType: 'Full-time',
    location: 'Philippines',
    problem:
      'Following strong performance as an In-house Sales Network Support Officer, the business needed someone to step up and own the sales administration function end-to-end — process discipline, analytics, CRM integrity, team output and strategic input to leadership — rather than have those responsibilities split across people.',
    solution:
      'I was promoted into the interim Sales Admin Manager role, taking ownership of end-to-end sales administration (reservations, documentation, approvals), building and maintaining Power BI / Excel dashboards for management reporting, safeguarding data integrity across the sales database and CRM, leading and mentoring the sales admin team, and supporting leadership with data-driven forecasting and planning.',
    architectureHighlights: [
      'Manage end-to-end sales administration — reservation, documentation and approval processes',
      'Coordinate across Sales, Marketing, Finance and Documentation teams; identify and remove process bottlenecks',
      'Analyse sales performance, conversion rates and agent productivity; build and maintain Power BI / Excel dashboards',
      'Generate daily, weekly and monthly reports for management, informing pricing, promos and sales strategy',
      'Maintain structured, accurate sales databases and monitor lead pipeline, inventory movement and transaction status',
      'Lead and mentor sales admin staff, setting performance standards and ensuring timely delivery',
      'Support leadership decision-making with KPI tracking, trend-based recommendations, forecasting and sales planning',
    ],
    metrics: [
      {
        label: 'Role Scope',
        value: 'End-to-end',
        description: 'Full ownership of the sales administration function, not just a single process step',
      },
      {
        label: 'Team Leadership',
        value: 'People Manager',
        description: 'Leads and mentors sales admin staff against clear performance standards',
      },
      {
        label: 'Reporting Cadence',
        value: 'Daily/Weekly/Monthly',
        description: 'Structured management reporting rhythm covering performance and KPIs',
      },
    ],
    deliverables: [
      {
        name: 'Sales Operations & Process Management',
        detail: 'End-to-end reservation, documentation and approvals with cross-department coordination',
      },
      {
        name: 'Data Analytics & Reporting',
        detail: 'Power BI / Excel dashboards and recurring reports supporting pricing and sales strategy',
      },
      {
        name: 'CRM & Data Management',
        detail: 'Structured sales databases, lead pipeline and inventory movement monitoring',
      },
      {
        name: 'Team Leadership & Strategic Support',
        detail: 'Mentoring sales admin staff and supporting forecasting and sales planning for management',
      },
    ],
    techStack: [
      { name: 'Sales Ops Leadership', role: 'End-to-end process ownership', category: 'leadership' },
      { name: 'Power BI / Excel', role: 'Dashboards & management reporting', category: 'analytics' },
      { name: 'CRM & Database Mgmt', role: 'Data integrity & pipeline monitoring', category: 'operations' },
      { name: 'Forecasting & Planning', role: 'Strategic support to leadership', category: 'commercial' },
    ],
    beforeAfter: {
      title: 'From Network Support to Owning the Sales Admin Function',
      beforeText:
        'Operational support for the Internal Sales Network handled transaction processing and reporting within a defined scope.',
      beforeMetric: 'Support role',
      afterText:
        'Promoted to own sales operations, analytics, CRM integrity, team leadership and strategic input to management end-to-end.',
      afterMetric: 'Manager (Interim)',
    },
    featured: true,
  },
  {
    id: 'pacifica-homes',
    title: 'Pacifica Homes Development Corporation',
    subtitle:
      'In-house Sales Network Support Officer — powering an internal real-estate sales network through transaction support, lead enablement, and conversion reporting.',
    clientName: 'Pacifica Homes Development Corporation (PHDC)',
    clientLogoText: 'PHDC',
    year: 'Aug 2025 – Feb 2026',
    category: 'Real Estate & Property',
    tags: [
      'Sales Operations',
      'Lead Generation Support',
      'Conversion Reporting',
      'Cross-Department Coordination',
      'Documentation Control',
    ],
    coverImage:
      'https://images.pexels.com/photos/106344/pexels-photo-106344.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    employmentType: 'Full-time',
    location: 'Philippines',
    problem:
      'An in-house real-estate sales network needed reliable operational backing: transactions, reservation concerns, promo applications and internal approvals were moving across several departments with no single point of accountability, while leadership lacked timely visibility on conversion performance.',
    solution:
      'I took ownership of end-to-end sales transaction support for the Internal Sales Network team — processing requirements, facilitating and monitoring internal approvals, securing marketing collateral for site visits and open houses, and consolidating sales metrics into accurate, on-time performance and conversion reports for management review.',
    architectureHighlights: [
      'Process and facilitate sales transactions and requirements for the Internal Sales Network team',
      'Facilitate and monitor internal approvals and requests — documentation, promo applications, and reservation concerns',
      'Assist in generating sales leads and secure marketing materials for site visits, open houses, and internal campaigns',
      'Collate and analyse key sales metrics covering performance, productivity, and conversion rates',
      'Act as liaison across Documentation, Finance, and Marketing so all sales team requirements are met',
      'Maintain organised, up-to-date sales records, reports, and tracking tools',
    ],
    metrics: [
      {
        label: 'Scope of Support',
        value: 'Network-wide',
        description: 'Single point of operational support for the entire Internal Sales Network team',
      },
      {
        label: 'Departments Aligned',
        value: '4+',
        description: 'Documentation, Finance, Marketing and Sales coordinated on every requirement',
      },
      {
        label: 'Reporting Cadence',
        value: 'On-time',
        description: 'Accurate sales and conversion reports submitted for management review',
      },
    ],
    deliverables: [
      {
        name: 'Sales Transaction & Operational Support',
        detail: 'Processing and facilitating transactions, requirements and internal approvals end to end',
      },
      {
        name: 'Lead Generation Assistance',
        detail: 'Supporting lead generation plus logistics for site visits, open houses and internal campaigns',
      },
      {
        name: 'Data Analysis & Reporting',
        detail: 'Performance, productivity and conversion-rate reporting prepared for management review',
      },
      {
        name: 'Records & Tracking Tools',
        detail: 'Organised, current sales records, documentation and tracking systems',
      },
    ],
    techStack: [
      { name: 'Sales Reporting', role: 'Conversion & productivity analysis', category: 'analytics' },
      { name: 'Approval Workflows', role: 'Documentation & promo applications', category: 'operations' },
      { name: 'Stakeholder Liaison', role: 'Finance, Marketing & Documentation', category: 'leadership' },
      { name: 'Campaign Logistics', role: 'Site visits & open houses', category: 'commercial' },
    ],
    featured: true,
  },
  {
    id: 'top-juice-macquarie',
    title: 'Top Juice Macquarie (Franchise)',
    subtitle:
      'Retail Sales Supervisor — running daily store operations, building the team, and applying market analysis and digital tactics to lift revenue.',
    clientName: 'Top Juice Macquarie (Franchise)',
    clientLogoText: 'TOP JUICE',
    year: 'Jan 2024 – Mar 2025',
    category: 'Retail Operations',
    tags: [
      'Store Operations',
      'Inventory Management',
      'Staff Training',
      'Revenue Strategy',
      'Market Analysis',
      'Digital Marketing',
    ],
    coverImage:
      'https://images.pexels.com/photos/577195/pexels-photo-577195.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    employmentType: 'Full-time',
    location: 'Macquarie, NSW, Australia',
    problem:
      'A franchise retail location needed consistent daily execution: inventory had to stay tight, frontline service standards had to hold up during peak trade, and the store still had to hit commercial targets in a competitive shopping-centre environment.',
    solution:
      'I supervised daily operations across inventory and sales performance monitoring, trained and mentored staff to raise efficiency and customer service, and implemented sales strategies backed by market analysis and digital marketing tactics to grow revenue and visibility.',
    architectureHighlights: [
      'Supervised daily store operations including inventory management and sales performance monitoring',
      'Trained and mentored frontline staff to improve efficiency and customer service standards',
      'Implemented sales strategies designed to drive revenue growth and meet business targets',
      'Conducted market analysis and applied digital marketing tactics to enhance visibility and customer acquisition',
    ],
    metrics: [
      {
        label: 'Ownership',
        value: 'Full Store',
        description: 'Accountable for end-to-end daily retail operations at the location',
      },
      {
        label: 'People Development',
        value: 'Team Mentoring',
        description: 'Hands-on training programme for efficiency and customer service',
      },
      {
        label: 'Growth Levers',
        value: 'Multi-channel',
        description: 'Market analysis paired with digital tactics for customer acquisition',
      },
    ],
    deliverables: [
      { name: 'Daily Operations Management', detail: 'Inventory control and sales performance monitoring' },
      { name: 'Team Training & Mentoring', detail: 'Raising staff efficiency and customer service quality' },
      { name: 'Revenue Strategy Execution', detail: 'Sales strategies aligned to franchise business targets' },
      { name: 'Market & Digital Analysis', detail: 'Competitive analysis and digital campaigns for acquisition' },
    ],
    techStack: [
      { name: 'Team Supervision', role: 'Rostering, coaching & standards', category: 'leadership' },
      { name: 'Inventory Control', role: 'Stock accuracy & wastage management', category: 'operations' },
      { name: 'Sales Monitoring', role: 'Daily performance tracking', category: 'analytics' },
      { name: 'Digital Marketing', role: 'Local visibility & acquisition', category: 'commercial' },
    ],
    beforeAfter: {
      title: 'From Reactive Shift Cover to Structured Retail Management',
      beforeText:
        'Daily trade managed shift-by-shift with inconsistent service standards, ad-hoc stock handling and limited local marketing presence.',
      beforeMetric: 'Reactive ops',
      afterText:
        'Structured supervision with trained staff, monitored inventory, tracked sales performance and deliberate market and digital activity supporting the targets.',
      afterMetric: 'Target-driven ops',
    },
    featured: true,
  },
  {
    id: 'cnpf-supervisor',
    title: 'Century Pacific Food Inc. — Supervisory',
    subtitle:
      'Sales Admin Supervisor — leading a sales administration team and turning raw FMCG sales data into decision-ready insight for sales and marketing.',
    clientName: 'Century Pacific Food Inc.',
    clientLogoText: 'CNPF',
    year: 'Mar 2020 – Jul 2022',
    category: 'FMCG & Distribution',
    tags: [
      'Team Leadership',
      'Sales Administration',
      'Data Analysis',
      'Trade Promotions',
      'Logistics Partnership',
      'Executive Reporting',
    ],
    coverImage:
      'https://images.pexels.com/photos/577210/pexels-photo-577210.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    employmentType: 'Full-time',
    location: 'Philippines',
    problem:
      'A major FMCG business was generating high volumes of raw sales data and order traffic, but the sales and marketing teams needed that activity translated into reliable documentation, clean customer coordination, and insight they could actually act on.',
    solution:
      'I led a team of sales administrators across order processing, documentation and customer coordination, then transformed raw sales data into actionable insights — analysing performance trends, generating comprehensive reports and presenting findings that supported data-driven decisions for the sales and marketing teams.',
    architectureHighlights: [
      'Led a team of sales administrators handling order processing, documentation, and customer coordination',
      'Transformed raw sales data into actionable insights by analysing performance trends',
      'Generated comprehensive reports and presented findings to support data-driven decision-making',
      'Fostered key cross-functional partnerships with Logistics and Marketing departments',
      'Ensured aligned strategies and seamless execution of trade promotions and supply chain activities',
    ],
    metrics: [
      {
        label: 'Leadership Scope',
        value: 'Team Lead',
        description: 'Directly led the sales administration team and its daily output',
      },
      {
        label: 'Decision Support',
        value: 'Exec-level',
        description: 'Reports and presented findings used for sales and marketing decisions',
      },
      {
        label: 'Cross-functional',
        value: 'Logistics + Mktg',
        description: 'Partnerships that aligned trade promotions with supply chain execution',
      },
    ],
    deliverables: [
      { name: 'Sales Admin Team Leadership', detail: 'Order processing, documentation and customer coordination' },
      { name: 'Performance Trend Analysis', detail: 'Raw sales data converted into actionable commercial insight' },
      { name: 'Comprehensive Reporting Pack', detail: 'Reports and presentations for data-driven decision-making' },
      { name: 'Trade Promotion Alignment', detail: 'Seamless execution with Logistics and Marketing' },
    ],
    techStack: [
      { name: 'People Leadership', role: 'Supervising the sales admin team', category: 'leadership' },
      { name: 'Data Analysis', role: 'Performance trend identification', category: 'analytics' },
      { name: 'Order-to-Delivery Ops', role: 'Processing & documentation control', category: 'operations' },
      { name: 'Trade Promotions', role: 'Marketing & supply chain alignment', category: 'commercial' },
    ],
    beforeAfter: {
      title: 'From Raw Sales Data to Decision-Ready Insight',
      beforeText:
        'High volumes of raw transactional sales data sitting in systems with limited interpretation for the commercial teams.',
      beforeMetric: 'Raw data',
      afterText:
        'Analysed performance trends, comprehensive reports and presented findings that directly supported sales and marketing decision-making.',
      afterMetric: 'Actionable insight',
    },
    featured: true,
  },
  {
    id: 'cnpf-assistant',
    title: 'Century Pacific Food Inc. — Sales Admin',
    subtitle:
      'Sales Admin Assistant — safeguarding order accuracy, delivery coordination and the sales records that reporting depends on.',
    clientName: 'Century Pacific Food Inc.',
    clientLogoText: 'CNPF',
    year: 'Sep 2018 – Mar 2020',
    category: 'FMCG & Distribution',
    tags: ['Order Management', 'Delivery Coordination', 'Records Accuracy', 'Inventory', 'Sales Reporting'],
    coverImage:
      'https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    employmentType: 'Full-time',
    location: 'Philippines',
    problem:
      'Customer orders in a fast-moving FMCG environment required tight handling — any slip in order accuracy, delivery timing or record keeping would ripple straight through to customers and to the reliability of sales reporting.',
    solution:
      'I managed customer orders and ensured timely delivery coordination, maintained accurate records of sales transactions and inventory, and assisted in preparing the sales reports and data analysis that the wider commercial team relied on.',
    architectureHighlights: [
      'Managed customer orders and ensured timely delivery coordination',
      'Maintained accurate records of sales transactions and inventory',
      'Assisted in the preparation of sales reports and data analysis',
      'Built the operational foundation later applied in a supervisory capacity',
    ],
    metrics: [
      { label: 'Order Handling', value: 'End-to-end', description: 'From customer order through to delivery coordination' },
      { label: 'Record Integrity', value: 'Accurate', description: 'Sales transaction and inventory records maintained' },
      { label: 'Reporting Support', value: 'Analyst-side', description: 'Assisted preparation of sales reports and analysis' },
    ],
    deliverables: [
      { name: 'Customer Order Management', detail: 'Order handling with timely delivery coordination' },
      { name: 'Transaction & Inventory Records', detail: 'Accurate, auditable record keeping' },
      { name: 'Sales Reporting Support', detail: 'Preparation of reports and supporting data analysis' },
    ],
    techStack: [
      { name: 'Order Processing', role: 'Customer order lifecycle', category: 'operations' },
      { name: 'Inventory Records', role: 'Stock and transaction accuracy', category: 'operations' },
      { name: 'Sales Reporting', role: 'Report preparation & analysis', category: 'analytics' },
      { name: 'Customer Coordination', role: 'Delivery expectations management', category: 'commercial' },
    ],
    featured: false,
  },
  {
    id: 'technowise-360',
    title: 'Technowise 360',
    subtitle:
      'Purchasing Officer — supplier negotiation, procurement and inventory optimisation to keep the supply chain efficient.',
    clientName: 'Technowise 360',
    clientLogoText: 'TECHNOWISE',
    year: 'Jan 2018 – Aug 2018',
    category: 'Procurement & Supply Chain',
    tags: ['Supplier Negotiation', 'Procurement', 'Inventory Optimisation', 'Purchase Orders'],
    coverImage:
      'https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    employmentType: 'Full-time',
    location: 'Philippines',
    problem:
      'The business needed goods and services sourced at the right price and delivered on time, without tying up capital in excess inventory or risking stockouts that would stall operations.',
    solution:
      'I handled supplier negotiations and the procurement of goods and services, monitored and maintained inventory levels to optimise supply chain efficiency, and processed purchase orders to ensure timely delivery of materials.',
    architectureHighlights: [
      'Handled supplier negotiations and procurement of goods and services',
      'Maintained and monitored inventory levels to optimise supply chain efficiency',
      'Processed purchase orders and ensured timely delivery of materials',
      'Developed the commercial negotiation instinct later applied in sales roles',
    ],
    metrics: [
      { label: 'Commercial Skill', value: 'Negotiation', description: 'Direct supplier negotiation ownership' },
      { label: 'Supply Chain', value: 'Optimised', description: 'Inventory levels monitored for efficiency' },
      { label: 'Fulfilment', value: 'On-time', description: 'Purchase orders processed for timely material delivery' },
    ],
    deliverables: [
      { name: 'Supplier Negotiation', detail: 'Sourcing and negotiating goods and services' },
      { name: 'Inventory Optimisation', detail: 'Monitoring levels for supply chain efficiency' },
      { name: 'Purchase Order Processing', detail: 'Ensuring timely delivery of materials' },
    ],
    techStack: [
      { name: 'Negotiation', role: 'Supplier terms & pricing', category: 'commercial' },
      { name: 'Procurement', role: 'Sourcing goods & services', category: 'operations' },
      { name: 'Inventory Monitoring', role: 'Supply chain efficiency', category: 'operations' },
      { name: 'PO Management', role: 'Order processing & delivery', category: 'operations' },
    ],
    featured: false,
  },
];

/** Core capability areas an employer is hiring for */
export const capabilitiesData: CapabilityArea[] = [
  {
    id: 'sales-leadership',
    title: 'Sales Leadership & Team Supervision',
    tagline:
      'Building, training and supervising sales and sales-admin teams that hit their numbers without dropping service standards.',
    iconName: 'Users',
    proficiency: 'Expert',
    yearsApplied: 5,
    toolsUsed: 'Coaching frameworks • Performance monitoring • Rostering',
    idealFor: 'Employers who need a supervisor who can own a team’s output from day one.',
    popular: true,
    deliverables: [
      'Led a team of sales administrators at Century Pacific Food Inc.',
      'Trained and mentored retail staff to improve efficiency and customer service',
      'Supervised daily operations and sales performance monitoring in a franchise store',
      'Diploma in Advanced Leadership and Management (Reach Community College, NSW)',
      'Cross-department liaison across Documentation, Finance and Marketing',
    ],
  },
  {
    id: 'sales-analytics',
    title: 'Sales Analytics, Reporting & BI',
    tagline:
      'Turning raw sales data into performance trends, conversion insight and reports leadership can act on.',
    iconName: 'BarChart3',
    proficiency: 'Expert',
    yearsApplied: 7,
    toolsUsed: 'Power BI • Advanced Excel • Data mining • MS Office Suite',
    idealFor: 'Commercial teams drowning in data but short on usable insight.',
    deliverables: [
      'Collate and analyse key sales metrics — performance, productivity and conversion rates',
      'Transform raw sales data into actionable insights and performance trend analysis',
      'Generate comprehensive reports and present findings to management',
      'Business Analytics & Data Visualisation using Power BI and Excel',
      'Data management and data mining across high-volume sales records',
    ],
  },
  {
    id: 'sales-operations',
    title: 'Sales Administration & Operations',
    tagline:
      'Owning the order-to-delivery engine: transactions, approvals, documentation and the records everything else depends on.',
    iconName: 'ClipboardList',
    proficiency: 'Expert',
    yearsApplied: 8,
    toolsUsed: 'Order processing • Documentation control • Tracking tools',
    idealFor: 'Sales organisations that need operational discipline behind the front line.',
    deliverables: [
      'Process and facilitate sales transactions and internal sales network requirements',
      'Facilitate and monitor internal approvals — documentation, promos, reservations',
      'Manage customer orders and ensure timely delivery coordination',
      'Maintain organised, up-to-date sales records, reports and tracking tools',
      'Retail sales administration and management experience across two markets',
    ],
  },
  {
    id: 'commercial-growth',
    title: 'B2B Sales, Marketing & Procurement',
    tagline:
      'Client relationship management, negotiation, market analysis and supply chain coordination that protects margin.',
    iconName: 'TrendingUp',
    proficiency: 'Advanced',
    yearsApplied: 6,
    toolsUsed: 'Market analysis • Digital marketing • Supplier negotiation',
    idealFor: 'Businesses growing accounts while keeping cost and supply under control.',
    deliverables: [
      'B2B sales, client relationship management and deal negotiation',
      'Conducted market analysis and used digital marketing tactics to grow acquisition',
      'Strategic marketing and content creation support for campaigns',
      'Supplier negotiation and procurement of goods and services',
      'Trade promotion execution aligned with Logistics and Marketing',
    ],
  },
];

/** How Edgar works once he joins a team */
export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Understand the Targets and the Territory',
    duration: 'Week 1',
    description:
      'Before changing anything, I learn the numbers: what the targets are, how the pipeline actually converts, who the key accounts are, and where the current process leaks time or margin.',
    deliverables: [
      'Baseline review of sales targets, pipeline and conversion rates',
      'Map of key accounts, stakeholders and internal approval paths',
      'Shortlist of the biggest quick-win bottlenecks',
    ],
    clientCommitment: 'Access to sales data and a briefing from the sales lead',
  },
  {
    step: 2,
    title: 'Fix the Operational Foundation',
    duration: 'Weeks 2–3',
    description:
      'Sales performance is unreliable when the admin layer is unreliable. I tighten order processing, documentation, approvals and record keeping so the team can sell instead of chasing paperwork.',
    deliverables: [
      'Clean, organised sales records and tracking tools',
      'Clear internal approval and documentation workflow',
      'Reduced back-and-forth between Sales, Finance and Marketing',
    ],
    clientCommitment: 'Sign-off on process changes',
  },
  {
    step: 3,
    title: 'Build the Reporting Layer',
    duration: 'Weeks 3–4',
    description:
      'I turn raw sales activity into a reporting rhythm — performance, productivity and conversion metrics presented in a format management can decide from, not just read.',
    deliverables: [
      'Recurring sales performance and conversion report',
      'Power BI / Excel dashboards on the metrics that matter',
      'Trend commentary highlighting risks and opportunities',
    ],
    clientCommitment: '30 minutes to agree the metrics that matter most',
  },
  {
    step: 4,
    title: 'Develop the Team',
    duration: 'Ongoing',
    description:
      'I train and mentor the people doing the work — service standards, product knowledge, admin accuracy and accountability — so performance is repeatable rather than dependent on one person.',
    deliverables: [
      'Structured training and mentoring for frontline and admin staff',
      'Clear individual accountability against team targets',
      'Improved efficiency and customer service consistency',
    ],
    clientCommitment: 'Support for coaching time within the roster',
  },
  {
    step: 5,
    title: 'Drive and Defend the Numbers',
    duration: 'Ongoing',
    description:
      'With the foundation, reporting and team in place, I focus on growth: lead generation support, campaign and promo execution, key account relationships, and negotiation that protects margin.',
    deliverables: [
      'Lead generation and campaign logistics support',
      'Trade promotion and site activity execution',
      'Consistent progress against revenue and conversion targets',
    ],
    clientCommitment: 'Regular target review with the commercial lead',
  },
];

/** Verified career achievements pulled directly from the CV */
export const achievementsData: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Promoted from Sales Admin Assistant to Sales Admin Supervisor',
    company: 'Century Pacific Food Inc.',
    period: '2018 → 2022',
    metricHighlight: 'Internal Promotion',
    description:
      'Progressed from managing customer orders and records to leading the sales administration team across order processing, documentation and customer coordination.',
    category: 'Leadership',
    icon: 'TrendingUp',
  },
  {
    id: 'ach-2',
    title: 'Turned raw sales data into board-ready commercial insight',
    company: 'Century Pacific Food Inc.',
    period: '2020 – 2022',
    metricHighlight: 'Data-Driven Decisions',
    description:
      'Analysed performance trends, generated comprehensive reports and presented findings that directly supported data-driven decision-making for the sales and marketing teams.',
    category: 'Analytics',
    icon: 'BarChart3',
  },
  {
    id: 'ach-3',
    title: 'International retail supervision experience in Australia',
    company: 'Top Juice Macquarie (Franchise)',
    period: '2024 – 2025',
    metricHighlight: 'AU Market Experience',
    description:
      'Supervised daily operations, inventory and sales performance while training staff and implementing revenue-driving strategies in the NSW retail market.',
    category: 'Operations',
    icon: 'Globe',
  },
  {
    id: 'ach-4',
    title: 'Diploma in Advanced Leadership and Management',
    company: 'Reach Community College, NSW Australia',
    period: '2023 – 2024',
    metricHighlight: 'Formal Leadership Credential',
    description:
      'Completed advanced study in leadership and management alongside hands-on supervisory work, strengthening people leadership and operational strategy capability.',
    category: 'Education',
    icon: 'GraduationCap',
  },
  {
    id: 'ach-7',
    title: 'Promoted to Sales Admin Manager (Interim)',
    company: 'Pacifica Homes Development Corporation',
    period: 'Feb 2026 – Present',
    metricHighlight: 'Internal Promotion',
    description:
      'Promoted from In-house Sales Network Support Officer to Sales Admin Manager (Interim), taking ownership of sales operations, analytics and reporting, CRM data integrity, team leadership, and strategic support to management.',
    category: 'Leadership',
    icon: 'TrendingUp',
  },
  {
    id: 'ach-5',
    title: 'Trusted liaison across four business functions',
    company: 'Pacifica Homes Development Corporation',
    period: '2025 – Present',
    metricHighlight: 'Cross-Department Trust',
    description:
      'Acts as the coordination point between Documentation, Finance, Marketing and Sales to ensure every sales team requirement is met without delay.',
    category: 'Coordination',
    icon: 'Network',
  },
  {
    id: 'ach-6',
    title: 'Commercial grounding in procurement and supply chain',
    company: 'Technowise 360',
    period: '2018',
    metricHighlight: 'Negotiation Experience',
    description:
      'Handled supplier negotiations, procurement and inventory optimisation — a cost-side perspective that sharpens margin awareness on the sales side.',
    category: 'Procurement',
    icon: 'Handshake',
  },
];

export const skillCategoriesData: SkillCategory[] = [
  {
    title: 'Sales Leadership & Management',
    icon: 'Users',
    skills: [
      {
        name: 'Team Supervision & Mentoring',
        level: 'Expert',
        years: 5,
        highlight: 'Led sales administrators and trained retail staff to raise efficiency and service standards',
      },
      {
        name: 'Leadership & Training',
        level: 'Expert',
        years: 5,
        highlight: 'Diploma in Advanced Leadership and Management, applied in live supervisory roles',
      },
      {
        name: 'Cross-Department Coordination',
        level: 'Expert',
        years: 6,
        highlight: 'Liaison across Documentation, Finance, Marketing and Logistics functions',
      },
      {
        name: 'Performance Management',
        level: 'Advanced',
        years: 5,
        highlight: 'Monitoring sales performance and holding teams to business targets',
      },
    ],
  },
  {
    title: 'Business Analytics & Reporting',
    icon: 'BarChart3',
    skills: [
      {
        name: 'Power BI',
        level: 'Advanced',
        years: 4,
        highlight: 'Business analytics and data visualisation for sales performance reporting',
      },
      {
        name: 'Advanced Microsoft Excel',
        level: 'Expert',
        years: 8,
        highlight: 'Sales modelling, trend analysis and management reporting packs',
      },
      {
        name: 'Data Management & Data Mining',
        level: 'Advanced',
        years: 6,
        highlight: 'Structuring high-volume sales and inventory data into usable datasets',
      },
      {
        name: 'Conversion & Productivity Analysis',
        level: 'Expert',
        years: 6,
        highlight: 'Collating key sales metrics across performance, productivity and conversion',
      },
    ],
  },
  {
    title: 'Sales Operations & Administration',
    icon: 'ClipboardList',
    skills: [
      {
        name: 'Sales Administration',
        level: 'Expert',
        years: 8,
        highlight: 'Order processing, documentation control and customer coordination at scale',
      },
      {
        name: 'Retail Management',
        level: 'Advanced',
        years: 3,
        highlight: 'Daily store operations, inventory management and sales monitoring',
      },
      {
        name: 'Procurement & Supply Chain',
        level: 'Advanced',
        years: 3,
        highlight: 'Supplier negotiation, purchase orders and inventory optimisation',
      },
      {
        name: 'Microsoft Office Suite',
        level: 'Expert',
        years: 8,
        highlight: 'Excel, Word, PowerPoint and Outlook used daily for commercial reporting',
      },
      {
        name: 'Smartsheet',
        level: 'Advanced',
        years: 2,
        highlight: 'Built CRF automation for sales-lead tracking, connecting data into one shared database',
      },
    ],
  },
  {
    title: 'Commercial & Marketing',
    icon: 'TrendingUp',
    skills: [
      {
        name: 'B2B Sales & Key Accounts',
        level: 'Advanced',
        years: 6,
        highlight: 'Client relationship management, opportunity identification and deal negotiation',
      },
      {
        name: 'Strategic Marketing',
        level: 'Advanced',
        years: 4,
        highlight: 'Market analysis, campaign support and content creation for sales activity',
      },
      {
        name: 'Lead Generation Support',
        level: 'Advanced',
        years: 3,
        highlight: 'Assisting lead generation plus logistics for site visits and open houses',
      },
      {
        name: 'Trade Promotions',
        level: 'Advanced',
        years: 3,
        highlight: 'Executing promotions in step with Logistics and Marketing partners',
      },
    ],
  },
];

export const faqData: FAQItem[] = [
  {
    category: 'Availability',
    question: 'What roles are you currently open to?',
    answer:
      'Sales Supervisor, Sales Manager, Sales Operations Supervisor, Sales Admin Supervisor and Key Account Management roles. I am currently working as Sales Admin Manager (Interim) at Pacifica Homes Development Corporation and I am open to conversations about the right next step.',
  },
  {
    category: 'Logistics',
    question: 'Are you open to relocation or international roles?',
    answer:
      'Yes. I am based in Angeles City, Pampanga, Philippines and I am open to relocation. I have already lived, studied and worked in NSW, Australia — completing a Diploma in Advanced Leadership and Management while supervising a retail franchise — so I am comfortable adapting to an international workplace.',
  },
  {
    category: 'Experience',
    question: 'What industries have you worked across?',
    answer:
      'Four: FMCG and distribution (Century Pacific Food Inc.), real estate and property development (Pacifica Homes Development Corporation), retail and food service (Top Juice Macquarie, Australia), and technology procurement (Technowise 360). That range means I adapt quickly to new products and sales cycles.',
  },
  {
    category: 'Experience',
    question: 'How strong is your data and reporting capability?',
    answer:
      'It is one of my core strengths. I use Power BI and advanced Excel for business analytics and data visualisation, and I have a track record of transforming raw sales data into performance trend analysis, comprehensive reports and presented findings that support real decisions — not just numbers on a page.',
  },
  {
    category: 'Work Style',
    question: 'How do you approach leading a team?',
    answer:
      'I lead by building the foundation first. I make sure the admin, documentation and reporting layer is reliable, then train and mentor the team so performance is repeatable. I hold people accountable to clear targets while staying hands-on — I have supervised both sales administrators and frontline retail staff.',
  },
  {
    category: 'Work Style',
    question: 'What is your working-hours flexibility?',
    answer:
      'I am in the Philippines (PHT / UTC+8) and I am flexible on shifts. My time in Australia means I am used to working within AU business hours, and I am open to schedules that overlap with US or EU teams for remote or hybrid roles.',
  },
  {
    category: 'Logistics',
    question: 'Can you provide references?',
    answer:
      'Yes — professional references from my previous supervisors and managers are available on request. Please reach out through the contact form or directly at Edgar.tuliao19@gmail.com and I will provide them promptly.',
  },
];
