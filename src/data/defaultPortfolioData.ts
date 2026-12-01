import type {
  AboutContent,
  EducationItem,
  EngineeringChallenge,
  ExperienceItem,
  ProcessStage,
  ProfileContent,
  ProjectItem,
  ServiceItem,
  SkillItem,
} from '../types/portfolio';

export const DEFAULT_PROFILE: ProfileContent = {
  fullName: 'Adebowale Adeyinka',
  firstName: 'Adebowale',
  lastName: 'Adeyinka',
  badgeCode: '№ 0001',
  title: 'Full-Stack Developer & Digital Solutions Provider',
  heroEyebrow: 'PORTFOLIO — 2026',
  heroHeadline: 'A creative developer.',
  heroSupporting:
    'I build thoughtful digital experiences, web applications and practical digital solutions.',
  primaryCta: "Let's discuss your project",
  secondaryCta: 'Explore my work',
  location: 'Nigeria · Available Worldwide',
  availability: 'Available for client projects & remote roles',
  portraitUrl: '/assets/adebowale-portrait.webp',
  cvUrl: '/cv/Adebowale_Adeyinka_CV_Placeholder.pdf',
  cvLabel: 'Download CV (PDF)',
  email: 'adeyinkaadebowale19@gmail.com',
  phone: '+2349024789388',
  whatsapp: '+2349024789388',
  github: 'https://github.com/yk-ade',
};

export const DEFAULT_ABOUT: AboutContent = {
  heading: 'Understanding problems first, then engineering dependable software.',
  paragraphs: [
    'I am a Full-Stack Developer and Computer Science graduate passionate about building practical, scalable and user-focused digital solutions.',
    'I enjoy transforming ideas into functional software products, from intuitive user interfaces to complete backend systems. My experience spans web application development, business websites, e-commerce platforms, dashboards, database management, API integration and AI-powered applications.',
    'My approach to software development goes beyond writing code. I focus on understanding problems, gathering requirements, designing practical solutions and building systems that deliver real value to users and businesses.',
    'I am interested in collaborating with innovative teams, helping businesses bring their ideas to life and contributing to meaningful software projects locally and internationally. My goal is to build technology that solves real problems and creates lasting value.',
  ],
  clientTrackRecord:
    'Built and delivered software solutions for five clients, including four final-year academic software projects and business-focused applications, with hands-on experience across frontend development, backend integration, database management and deployment.',
  positioningHighlights: [
    'Full-stack project execution from requirements gathering through deployment',
    'Practical problem-solver focused on business value, usability, and clean data structures',
    'Independent developer experienced in client communication and iterative delivery',
    'Focused on modern web architecture, relational databases, and practical AI integration',
  ],
};

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-dukas',
    slug: 'dukas',
    code_number: '01',
    title: 'Dukas',
    classification: 'Production Full-Stack E-Commerce Platform',
    project_type: 'Student-focused foodstuff ordering and delivery platform',
    institution_or_client: 'FUOYE Student Community',
    short_description:
      'Dukas is an online foodstuff ordering platform designed to make it easier for students, particularly FUOYE students, to purchase essential foodstuff and pantry products with convenient campus delivery or collection options.',
    editorial_tagline: 'Student foodstuff ordering & campus delivery, engineered end to end.',
    problem_solved:
      'Students purchasing essential dry foodstuff and pantry supplies often deal with fragmented market trips, uncertain delivery logistics, and manual payment confirmation. Dukas streamlines product browsing, persistent cart management, validated delivery fees, bank-transfer ordering, and WhatsApp receipt confirmation alongside a secured administrative dashboard.',
    role_title: 'Sole Developer (End-to-End Architecture & Deployment)',
    contributions: [
      'Requirements gathering',
      'Frontend development',
      'Backend integration',
      'Database design',
      'UI/UX implementation',
      'Admin dashboard development',
      'Authentication and security',
      'Checkout and payment workflow',
      'Testing and debugging',
      'Deployment and hosting',
    ],
    technologies: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS 4',
      'Supabase',
      'PostgreSQL',
      'Docker',
      'Vitest',
    ],
    features: [
      {
        group: 'Storefront & Ordering Workflow',
        items: [
          'Product catalogue & structured browsing',
          'Persistent shopping cart',
          'Customer checkout & customer details collection',
          'Delivery fee validation for campus delivery or collection',
          'Bank transfer ordering & WhatsApp receipt sharing',
          'Customer order records',
        ],
      },
      {
        group: 'Admin Dashboard & Security Controls',
        items: [
          'Protected administrative dashboard & admin authentication',
          'Product management & product image management',
          'Order management & order verification',
          'Configurable payment settings',
          'Checkout protection, rate limiting & CAPTCHA challenge',
        ],
      },
    ],
    technical_details: [
      'Designed PostgreSQL database tables on Supabase separating public product catalogue reads from authenticated administrative product, payment-setting, and order-verification mutations.',
      'Engineered multi-layered checkout protection combining CAPTCHA verification, rate limiting, and server-validated delivery fees before order persistence.',
      'Built a persistent client shopping cart paired with structured bank-transfer instructions and one-tap WhatsApp receipt confirmation tailored to student workflows.',
      'Containerized development workflows with Docker and implemented automated unit/integration checks using Vitest prior to production deployment on dukas.com.ng.',
    ],
    live_url: 'https://dukas.com.ng',
    github_url: 'https://github.com/yk-ade/Dukas',
    status: 'Live & Deployed',
    card_theme: 'cobalt',
    cover_image_url: '/assets/dukas-showcase.webp',
    is_placeholder_visual: false,
    placeholder_note: null,
    featured: true,
    sort_order: 1,
  },
  {
    id: 'proj-purpose-space',
    slug: 'purpose-space-digital-agency',
    code_number: '02',
    title: 'Purpose Space Digital Agency',
    classification: 'Client-Oriented Business Website & Admin Suite',
    project_type: 'Digital agency website',
    institution_or_client: 'Purpose Space Digital Agency',
    short_description:
      'A professional digital agency website designed to showcase services, establish a credible online presence, present portfolio work and pricing structure, and convert prospective clients.',
    editorial_tagline: 'Service positioning, enquiry flow, and brand presence built for client conversion.',
    problem_solved:
      'Service-based digital businesses require a fast, credible web presence that communicates capabilities clearly, answers scope expectations, and routes client enquiries smoothly. Purpose Space combines an interactive public showcase, SEO structure, pricing overview, enquiry form, WhatsApp integration, and an internal admin dashboard.',
    role_title: 'Sole Developer — Handled Entire Development',
    contributions: [
      'Complete frontend architecture and responsive UI implementation',
      'Service showcase, project portfolio & pricing sections',
      'Contact & enquiry workflow alongside direct WhatsApp integration',
      'Search engine optimization (SEO) & interactive motion polish',
      'Administrative dashboard implementation and live deployment',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    features: [
      {
        group: 'Client Acquisition & Brand Presentation',
        items: [
          'Service showcase',
          'Project portfolio',
          'Pricing section',
          'Contact and enquiry form',
          'WhatsApp integration',
          'Responsive design across desktop, tablet & mobile',
          'Refined animations and interactions',
        ],
      },
      {
        group: 'Management & Search Visibility',
        items: ['SEO optimization', 'Admin dashboard'],
      },
    ],
    technical_details: [
      'Built modular, strongly typed React + TypeScript interface sections styled with Tailwind CSS for maintainable layout consistency.',
      'Structured semantic headings and metadata for search engine discoverability alongside responsive breakpoints.',
      'Connected structured enquiry capture and direct WhatsApp messaging with an internal admin dashboard to support client operations.',
    ],
    live_url: null,
    github_url: null,
    status: 'Live & Deployed',
    card_theme: 'sage',
    cover_image_url: null,
    is_placeholder_visual: true,
    placeholder_note:
      'Verified Purpose Space screenshots, live domain link, and GitHub repository URL are ready to attach via Admin Dashboard -> Projects.',
    featured: true,
    sort_order: 2,
  },
  {
    id: 'proj-rectem-sims',
    slug: 'rectem-student-information-management-system',
    code_number: '03',
    title: 'RECTEM Student Information Management System',
    classification: 'Final-Year Academic Software Engineering Project',
    project_type: 'Full-stack student information management system',
    institution_or_client: "Redeemer's College of Technology and Management (RECTEM)",
    short_description:
      'A centralized web-based platform designed to manage student information, 24-unit capped course registration, academic records, batch Excel result uploads, and automatic GPA/CGPA computation.',
    editorial_tagline: 'Centralized academic records, 24-unit course constraints & automated GPA/CGPA.',
    problem_solved:
      'Managing student bio-data, course unit limits, department filtering, and semester examination grading across fragmented spreadsheets creates administrative bottlenecks and manual grading mistakes. This system centralizes student registration, course enrollment rules, batch result processing, and printable academic transcripts under role-based access control.',
    role_title: 'Final-Year Software Engineering Developer',
    contributions: [
      'Relational MySQL database schema design across departments, programmes, courses, students, and results',
      'Student authentication, profile management & profile picture upload system',
      'Course registration engine enforcing the 24-credit-unit maximum limit',
      'Automatic GPA and cumulative CGPA calculation logic',
      'Role-based administrative dashboard with department and academic level filtering',
      'Batch Excel examination result upload workflow and printable result reports',
      'AI-powered error assistance and automated student performance comments & notifications',
    ],
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'XAMPP'],
    features: [
      {
        group: 'Student Functionality',
        items: [
          'Student registration and authentication',
          'Student profile management & profile picture uploads',
          'Course registration with strict 24-unit maximum limit',
          'Examination result viewing',
          'Automatic GPA calculation & automatic CGPA calculation',
        ],
      },
      {
        group: 'Administrative Functionality',
        items: [
          'Admin dashboard with role-based access control',
          'Department, programme & course management',
          'Examination result uploading & batch Excel result uploads',
          'Filtering students by department and academic level',
          'Result reports and formatted printing',
        ],
      },
      {
        group: 'AI Functionality',
        items: ['AI-powered error assistance', 'Performance comments and notifications'],
      },
    ],
    technical_details: [
      'Modeled relational MySQL tables connecting departments, academic programmes, levels, course credit weights, student enrollments, and semester grade records.',
      'Implemented server-side PHP validation enforcing the 24-unit course registration ceiling per semester before committing enrollment transactions.',
      'Engineered automated weighted grade-point aggregation to compute semester GPA and multi-semester cumulative CGPA accurately upon individual or Excel batch result uploads.',
      'Enforced role-based session guards separating student self-service portals from administrative grading, filtering, and printable report views, augmented with AI-assisted error guidance and performance remarks.',
    ],
    live_url: null,
    github_url: null,
    status: 'Completed Final-Year Project',
    card_theme: 'sand',
    cover_image_url: null,
    is_placeholder_visual: true,
    placeholder_note:
      'Actual XAMPP/interface screenshots and GitHub repository URL can be uploaded from Admin Dashboard -> Projects.',
    featured: true,
    sort_order: 3,
  },
];

export const DEFAULT_SKILLS: SkillItem[] = [
  // Programming Languages
  { id: 'sk-1', category: 'Programming Languages', name: 'Python', level_label: 'Intermediate', sort_order: 1 },
  { id: 'sk-2', category: 'Programming Languages', name: 'JavaScript', level_label: 'Intermediate', sort_order: 2 },
  { id: 'sk-3', category: 'Programming Languages', name: 'TypeScript', level_label: 'Intermediate', sort_order: 3 },
  { id: 'sk-4', category: 'Programming Languages', name: 'HTML', level_label: 'Advanced', sort_order: 4 },
  { id: 'sk-5', category: 'Programming Languages', name: 'CSS', level_label: 'Advanced', sort_order: 5 },
  // Frameworks & Libraries
  { id: 'sk-6', category: 'Frameworks & Libraries', name: 'React', level_label: null, sort_order: 1 },
  { id: 'sk-7', category: 'Frameworks & Libraries', name: 'Node.js', level_label: null, sort_order: 2 },
  { id: 'sk-8', category: 'Frameworks & Libraries', name: 'Next.js', level_label: null, sort_order: 3 },
  { id: 'sk-9', category: 'Frameworks & Libraries', name: 'Vite', level_label: null, sort_order: 4 },
  { id: 'sk-10', category: 'Frameworks & Libraries', name: 'Tailwind CSS', level_label: null, sort_order: 5 },
  // Databases & Backend
  { id: 'sk-11', category: 'Databases & Backend', name: 'MySQL', level_label: null, sort_order: 1 },
  { id: 'sk-12', category: 'Databases & Backend', name: 'PostgreSQL', level_label: null, sort_order: 2 },
  { id: 'sk-13', category: 'Databases & Backend', name: 'Supabase', level_label: null, sort_order: 3 },
  { id: 'sk-14', category: 'Databases & Backend', name: 'Firebase', level_label: null, sort_order: 4 },
  // Other Technical Skills
  { id: 'sk-15', category: 'Other Technical Skills', name: 'Git and GitHub', level_label: null, sort_order: 1 },
  { id: 'sk-16', category: 'Other Technical Skills', name: 'REST API development and integration', level_label: null, sort_order: 2 },
  { id: 'sk-17', category: 'Other Technical Skills', name: 'Database design and management', level_label: null, sort_order: 3 },
  { id: 'sk-18', category: 'Other Technical Skills', name: 'Authentication and authorization', level_label: null, sort_order: 4 },
  { id: 'sk-19', category: 'Other Technical Skills', name: 'AI integration', level_label: null, sort_order: 5 },
  { id: 'sk-20', category: 'Other Technical Skills', name: 'Docker', level_label: null, sort_order: 6 },
  { id: 'sk-21', category: 'Other Technical Skills', name: 'Deployment and hosting', level_label: null, sort_order: 7 },
  // Areas of Strength
  { id: 'sk-22', category: 'Areas of Strength', name: 'Frontend development', level_label: null, sort_order: 1 },
  { id: 'sk-23', category: 'Areas of Strength', name: 'Backend development', level_label: null, sort_order: 2 },
  { id: 'sk-24', category: 'Areas of Strength', name: 'Database design', level_label: null, sort_order: 3 },
  { id: 'sk-25', category: 'Areas of Strength', name: 'UI implementation', level_label: null, sort_order: 4 },
  { id: 'sk-26', category: 'Areas of Strength', name: 'System architecture', level_label: null, sort_order: 5 },
  { id: 'sk-27', category: 'Areas of Strength', name: 'Debugging and problem-solving', level_label: null, sort_order: 6 },
  { id: 'sk-28', category: 'Areas of Strength', name: 'API development and integration', level_label: null, sort_order: 7 },
  { id: 'sk-29', category: 'Areas of Strength', name: 'Deployment and hosting', level_label: null, sort_order: 8 },
  { id: 'sk-30', category: 'Areas of Strength', name: 'AI integration', level_label: null, sort_order: 9 },
  // Development Tools
  { id: 'sk-31', category: 'Development Tools', name: 'Visual Studio Code', level_label: null, sort_order: 1 },
  { id: 'sk-32', category: 'Development Tools', name: 'GitHub', level_label: null, sort_order: 2 },
  { id: 'sk-33', category: 'Development Tools', name: 'XAMPP', level_label: null, sort_order: 3 },
  { id: 'sk-34', category: 'Development Tools', name: 'Postman', level_label: null, sort_order: 4 },
  { id: 'sk-35', category: 'Development Tools', name: 'Supabase', level_label: null, sort_order: 5 },
  { id: 'sk-36', category: 'Development Tools', name: 'Vercel', level_label: null, sort_order: 6 },
  { id: 'sk-37', category: 'Development Tools', name: 'Render', level_label: null, sort_order: 7 },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    service_group: 'software_development',
    title: 'Business Website Development',
    description:
      'Credible, fast, mobile-responsive company websites designed to communicate services clearly and turn visitors into enquiries.',
    deliverables: ['Custom responsive layout', 'Enquiry & WhatsApp capture', 'Production deployment'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 1,
  },
  {
    id: 'srv-2',
    service_group: 'software_development',
    title: 'Web Application Development',
    description:
      'Full-stack web applications combining clean React/TypeScript interfaces with structured relational databases and authentication.',
    deliverables: ['Frontend & backend architecture', 'Authentication & access rules', 'Testing & deployment'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 2,
  },
  {
    id: 'srv-3',
    service_group: 'software_development',
    title: 'E-Commerce Website Development',
    description:
      'Online product catalogues, persistent carts, bank-transfer or checkout workflows, delivery validation, and order management.',
    deliverables: ['Storefront & persistent cart', 'Checkout & receipt workflow', 'Store admin panel'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 3,
  },
  {
    id: 'srv-4',
    service_group: 'software_development',
    title: 'Custom Software Development',
    description:
      'Purpose-built software systems tailored around specific institutional, academic, or business operational workflows.',
    deliverables: ['Requirements specification', 'Custom business rules & schema', 'Documentation & handover'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 4,
  },
  {
    id: 'srv-5',
    service_group: 'software_development',
    title: 'Dashboard & Admin Panel Development',
    description:
      'Role-protected administrative interfaces for managing records, users, inventory, orders, batch uploads, and printable reports.',
    deliverables: ['Role-based access control', 'CRUD tables & filtering', 'Report views & exports'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 5,
  },
  {
    id: 'srv-6',
    service_group: 'software_development',
    title: 'Personal Portfolio Websites',
    description:
      'Bespoke, editorial-grade personal websites for developers, consultants, and founders with editable content dashboards.',
    deliverables: ['Custom visual direction', 'Case-study showcase', 'Admin content management'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 6,
  },
  {
    id: 'srv-7',
    service_group: 'software_development',
    title: 'Landing Page Development',
    description:
      'Focused single-page builds crafted for product launches, service campaigns, and clear call-to-action conversion.',
    deliverables: ['High-clarity layout', 'Optimized load performance', 'Lead form / WhatsApp action'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 7,
  },
  {
    id: 'srv-8',
    service_group: 'software_development',
    title: 'Website Redesign',
    description:
      'Rebuilding dated or underperforming websites with refined typography, responsive mobile UX, and maintainable modern code.',
    deliverables: ['UX & structure audit', 'Modern responsive UI', 'Smooth migration'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 8,
  },
  {
    id: 'srv-9',
    service_group: 'software_development',
    title: 'Database Design & Management',
    description:
      'Relational data modeling in PostgreSQL, Supabase, or MySQL with clean foreign keys, constraints, indexes, and RLS security.',
    deliverables: ['Normalized schema design', 'Row Level Security policies', 'SQL migrations'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 9,
  },
  {
    id: 'srv-10',
    service_group: 'software_development',
    title: 'API Development & Integration',
    description:
      'Connecting web interfaces to REST endpoints, backend services, transactional email, authentication, and AI capabilities.',
    deliverables: ['REST API integration', 'Server-side validation', 'Resilient error handling'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 10,
  },
  {
    id: 'srv-11',
    service_group: 'software_development',
    title: 'UI Implementation',
    description:
      'Translating design specifications and visual references into clean, accessible, component-driven React and Tailwind CSS code.',
    deliverables: ['Reusable TypeScript components', 'Polished motion & hover states', 'Mobile responsiveness'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 11,
  },
  {
    id: 'srv-12',
    service_group: 'software_development',
    title: 'Web Hosting & Deployment',
    description:
      'Setting up production environments on Vercel, Render, or Supabase with SSL, environment protection, and custom domain DNS.',
    deliverables: ['Cloud hosting setup', 'Custom domain & HTTPS', 'Environment configuration'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 12,
  },
  {
    id: 'srv-13',
    service_group: 'software_development',
    title: 'Website Maintenance & Technical Support',
    description:
      'Reliable post-launch support covering bug fixes, content updates, performance checks, and incremental improvements.',
    deliverables: ['Issue diagnosis & fixes', 'Content & asset updates', 'Routine health checks'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 13,
  },
  {
    id: 'srv-14',
    service_group: 'software_development',
    title: 'Technical Consulting',
    description:
      'Helping founders, students, and small businesses scope requirements, select practical tech stacks, and plan realistic builds.',
    deliverables: ['Requirements breakdown', 'Stack & hosting guidance', 'Implementation roadmap'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 14,
  },
  // Additional Digital Services (Clearly Separated)
  {
    id: 'srv-15',
    service_group: 'digital_marketing',
    title: 'Basic SEO Setup',
    description:
      'Foundational search engine optimization covering semantic page structure, descriptive metadata, Open Graph tags, and sitemaps.',
    deliverables: ['Meta & Open Graph setup', 'Sitemap & robots.txt', 'Search indexing readiness'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 15,
  },
  {
    id: 'srv-16',
    service_group: 'digital_marketing',
    title: 'Instagram & Facebook Advertising Management',
    description:
      'Focused social advertising campaign setup and monitoring to help businesses drive targeted enquiries and local visibility.',
    deliverables: ['Campaign & audience setup', 'Ad placement configuration', 'Performance tracking'],
    quotation_note: 'Custom quotation based on project requirements',
    is_active: true,
    sort_order: 16,
  },
];

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-flyonsafeair',
    company: 'FlyOnSafeAir Web Logistics Limited',
    position: 'Web Development Intern',
    period_label: 'Duration: Four Months',
    track_note: 'Primary Software & Web Development Experience',
    responsibilities: [
      'Web development and responsive frontend implementation',
      'UI implementation translating business requirements into clean interfaces',
      'Database management and structured data updates',
      'Client communication, project planning, and requirements gathering',
      'Deployment, hosting setup, and ongoing technical support and maintenance',
    ],
    is_primary_software_role: true,
    sort_order: 1,
  },
  {
    id: 'exp-hanmark',
    company: 'Hanmark Nigeria Limited',
    position: 'Network Engineering Intern',
    period_label: 'Started August 2026',
    track_note: 'Systems & Network Infrastructure Background (Complementary Technical Foundation)',
    responsibilities: [
      'Technical support and practical diagnostics',
      'Network configuration and connectivity setup',
      'Hardware installation and infrastructure maintenance',
    ],
    is_primary_software_role: false,
    sort_order: 2,
  },
];

export const DEFAULT_EDUCATION: EducationItem[] = [
  {
    id: 'edu-rectem',
    institution: "Redeemer's College of Technology and Management (RECTEM)",
    short_name: 'RECTEM',
    qualification: 'National Diploma in Computer Science',
    completion_year: '2026',
    grade: 'Upper Credit',
    cgpa: '3.10 / 4.00',
    notes: 'Completed foundational coursework in software engineering, relational databases, web technologies, and capstone system implementation.',
    certificate_url: null,
    sort_order: 1,
  },
  {
    id: 'edu-strategic-planning-ai',
    institution: 'Professional Certification',
    short_name: 'CERTIFICATION',
    qualification: 'Strategic Planning in the AI Age',
    completion_year: '2026',
    grade: null,
    cgpa: null,
    notes: 'Professional certificate covering strategic planning principles in the context of artificial intelligence.',
    certificate_url: '/cv/Strategic-Planning-in-the-AI-Age.pdf',
    sort_order: 2,
  },
];

export const ENGINEERING_CHALLENGES: EngineeringChallenge[] = [
  {
    id: 'ch-01',
    code: 'CASE 01',
    projectContext: 'Dukas — Student Foodstuff Platform',
    title: 'Securing E-Commerce Checkout, Delivery Fees & Bank-Transfer Orders',
    problem:
      'Public ordering forms without rate controls or server-side fee checks are vulnerable to spam orders, manipulated delivery charges, and unverified payment claims.',
    approach:
      'Separated public catalogue browsing from protected checkout validation, pairing persistent client cart state with Supabase PostgreSQL constraints and layered anti-abuse checks.',
    solution:
      'Implemented CAPTCHA verification, request rate limiting, server-validated delivery fees, structured bank-transfer payment settings, WhatsApp receipt sharing, and an admin verification queue.',
    tags: ['Supabase', 'PostgreSQL', 'Rate Limiting', 'CAPTCHA', 'Order Workflow'],
  },
  {
    id: 'ch-02',
    code: 'CASE 02',
    projectContext: 'RECTEM Student Information System',
    title: 'Enforcing 24-Unit Course Limits & Automated GPA/CGPA Processing',
    problem:
      'Academic records involve tightly coupled relationships between departments, levels, course credit weights, and multi-semester grades where manual spreadsheet formulas often break.',
    approach:
      'Modeled normalized MySQL tables linking students, programmes, courses, and semester enrollments, moving credit-unit validation and grade-point math to deterministic server-side rules.',
    solution:
      'Built a 24-credit-unit ceiling check during course registration, batch Excel examination result ingestion, automatic semester GPA & cumulative CGPA calculation, and printable result reports.',
    tags: ['MySQL', 'PHP', 'Relational Modeling', 'Excel Batch Upload', 'GPA/CGPA Engine'],
  },
  {
    id: 'ch-03',
    code: 'CASE 03',
    projectContext: 'Across Client & Academic Builds',
    title: 'Role-Based Access Control & Practical Administrative Workflows',
    problem:
      'Students, customers, and administrators interact with the same underlying data but require strictly isolated permissions and task-focused interfaces.',
    approach:
      'Designed explicit authentication checks and role boundaries before building dashboard UIs, ensuring public views remain read-only where appropriate and admin routes verify identity.',
    solution:
      'Delivered dedicated admin dashboards across Dukas, Purpose Space, and RECTEM SIMS supporting product/course CRUD, department/level filtering, order verification, and AI-assisted error/performance feedback.',
    tags: ['Authentication', 'RBAC', 'Admin Dashboards', 'AI Assistance', 'Deployment'],
  },
];

export const WORKING_PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    eyebrow: 'First',
    verb: 'Discover',
    subtitle: 'the real problem',
    stageTitle: 'Discovery',
    description:
      "Every engagement starts with listening carefully to your business goals, target users, operational bottlenecks, and practical constraints.",
    pillars: ['Goals', 'Users', 'Scope'],
    tint: 'cream',
  },
  {
    number: '02',
    eyebrow: 'Second',
    verb: 'Plan',
    subtitle: 'with structure',
    stageTitle: 'Planning',
    description:
      'Requirements, user roles, database relationships, and interface flows are mapped out clearly before writing production code.',
    pillars: ['Requirements', 'Schema', 'Architecture'],
    tint: 'sage',
  },
  {
    number: '03',
    eyebrow: 'Third',
    verb: 'Develop',
    subtitle: 'end to end',
    stageTitle: 'Development',
    description:
      'Responsive interfaces, clean TypeScript components, backend APIs, and secure authentication are built iteratively with clear communication.',
    pillars: ['Frontend', 'Backend', 'Security'],
    tint: 'lavender',
  },
  {
    number: '04',
    eyebrow: 'Fourth',
    verb: 'Test',
    subtitle: 'for reliability',
    stageTitle: 'Testing',
    description:
      'Core workflows, edge cases, mobile layouts, validation rules, and database permissions are verified thoroughly to prevent regressions.',
    pillars: ['Validation', 'Devices', 'Debugging'],
    tint: 'peach',
  },
  {
    number: '05',
    eyebrow: 'Finally',
    verb: 'Deliver',
    subtitle: '& support',
    stageTitle: 'Delivery',
    description:
      'The completed application is deployed to production with SSL, custom domain readiness, handover guidance, and ongoing technical support.',
    pillars: ['Deployment', 'Handover', 'Support'],
    tint: 'sand',
  },
];

interface AssetChecklistItem {
  id: string;
  item: string;
  category: 'Supplied & Active' | 'Replaceable / Pending Upload';
  currentState: string;
  whereToUpdate: string;
}

export const ASSET_CHECKLIST: AssetChecklistItem[] = [
  {
    id: 'asset-portrait',
    item: 'Professional Portrait Photograph',
    category: 'Supplied & Active',
    currentState: 'Supplied studio portrait optimized (.webp + .jpg) and active on ID badge & Open Graph.',
    whereToUpdate: 'Admin Dashboard -> Website Content / Settings',
  },
  {
    id: 'asset-dukas',
    item: 'Dukas Live Link, GitHub Repo & Showcase Graphic',
    category: 'Supplied & Active',
    currentState: 'Live URL (dukas.com.ng), GitHub repo (github.com/yk-ade/Dukas), and Dukas showcase graphic active.',
    whereToUpdate: 'Admin Dashboard -> Projects -> Dukas',
  },
  {
    id: 'asset-cv',
    item: 'Updated Curriculum Vitae (PDF)',
    category: 'Replaceable / Pending Upload',
    currentState: 'Clean downloadable summary PDF active as a replaceable slot until your updated CV PDF is ready.',
    whereToUpdate: 'Admin Dashboard -> Settings -> Upload New CV PDF',
  },
  {
    id: 'asset-purpose-space',
    item: 'Purpose Space Digital Agency — Live URL, GitHub Repo & Screenshots',
    category: 'Replaceable / Pending Upload',
    currentState: 'Clearly labeled architectural wireframe preview displayed (no fabricated stock screenshots).',
    whereToUpdate: 'Admin Dashboard -> Projects -> Purpose Space Digital Agency',
  },
  {
    id: 'asset-rectem',
    item: 'RECTEM Student Information System — Interface Screenshots & GitHub Repo',
    category: 'Replaceable / Pending Upload',
    currentState: 'Clearly labeled system architecture preview displayed (no fabricated stock screenshots).',
    whereToUpdate: 'Admin Dashboard -> Projects -> RECTEM SIMS',
  },
];
