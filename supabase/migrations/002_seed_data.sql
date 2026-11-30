-- =============================================================================
-- ADEBOWALE ADEYINKA — PERSONAL DEVELOPER PORTFOLIO
-- Migration 002: Authentic Seed Data (Projects, Skills, Services, Experience, Education)
-- Strictly adheres to verified facts — zero fabricated metrics, testimonials, or scores.
-- =============================================================================

-- 1. SITE CONTENT
INSERT INTO public.site_content (key, section, value)
VALUES
  (
    'profile',
    'identity',
    '{
      "fullName": "Adebowale Adeyinka",
      "firstName": "Adebowale",
      "lastName": "Adeyinka",
      "badgeCode": "№ 0001",
      "title": "Full-Stack Developer & Digital Solutions Provider",
      "heroEyebrow": "PORTFOLIO — 2026",
      "heroHeadline": "A creative developer.",
      "heroSupporting": "I build thoughtful digital experiences, web applications and practical digital solutions.",
      "primaryCta": "Let''s discuss your project",
      "secondaryCta": "Explore my work",
      "location": "Nigeria · Available Worldwide",
      "availability": "Available for client projects & remote roles",
      "portraitUrl": "/assets/adebowale-portrait.webp",
      "cvUrl": "/cv/Adebowale_Adeyinka_CV_Placeholder.pdf",
      "cvLabel": "Download CV (Replaceable PDF)",
      "email": "adeyinkaadebowale19@gmail.com",
      "phone": "+2349024789388",
      "whatsapp": "+2349024789388",
      "github": "https://github.com/yk-ade"
    }'::jsonb
  ),
  (
    'about',
    'about',
    '{
      "heading": "Practical engineering grounded in real-world problem solving.",
      "paragraphs": [
        "I am a Full-Stack Developer and Computer Science graduate passionate about building practical, scalable and user-focused digital solutions.",
        "I enjoy transforming ideas into functional software products, from intuitive user interfaces to complete backend systems. My experience spans web application development, business websites, e-commerce platforms, dashboards, database management, API integration and AI-powered applications.",
        "My approach to software development goes beyond writing code. I focus on understanding problems, gathering requirements, designing practical solutions and building systems that deliver real value to users and businesses.",
        "I am interested in collaborating with innovative teams, helping businesses bring their ideas to life and contributing to meaningful software projects locally and internationally. My goal is to build technology that solves real problems and creates lasting value."
      ],
      "clientTrackRecord": "Built and delivered software solutions for five clients, including four final-year academic software projects and business-focused applications, with hands-on experience across frontend development, backend integration, database management and deployment.",
      "positioningHighlights": [
        "End-to-end delivery from requirements gathering to production deployment",
        "Independent full-stack execution across UI, APIs, relational databases & auth",
        "Practical problem-solver focused on business clarity, usability and maintainability",
        "Active exploration of AI integration and modern software product engineering"
      ]
    }'::jsonb
  )
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now();

-- 2. SELECTED PROJECTS (Dukas, Purpose Space Digital Agency, RECTEM SIMS)
INSERT INTO public.projects (
  slug, code_number, title, classification, project_type, institution_or_client,
  short_description, editorial_tagline, problem_solved, role_title,
  contributions, technologies, features, technical_details,
  live_url, github_url, status, card_theme, cover_image_url,
  is_placeholder_visual, placeholder_note, featured, sort_order
)
VALUES
  (
    'dukas',
    '01',
    'Dukas',
    'Production E-Commerce Platform',
    'Student-focused foodstuff ordering and delivery platform',
    'FUOYE Campus Community',
    'An online foodstuff ordering platform designed to make it easier for students, particularly FUOYE students, to purchase essential foodstuff and pantry products with campus delivery or collection.',
    'Essential campus foodstuff ordering, engineered end to end.',
    'University students frequently face time constraints, fragmented local market pricing, and inconvenient transport when restocking essential dry foodstuff and pantry items. Dukas centralizes product browsing, persistent cart management, verified bank-transfer checkout, and WhatsApp receipt confirmation into a streamlined mobile-first workflow.',
    'Sole Developer (Requirements to Production Deployment)',
    ARRAY[
      'Requirements gathering & workflow planning',
      'Frontend architecture & responsive UI/UX implementation',
      'Supabase backend integration & PostgreSQL schema design',
      'Admin dashboard, product & order management',
      'Authentication, checkout protection, rate limiting & CAPTCHA',
      'Bank transfer payment settings & WhatsApp receipt sharing workflow',
      'Testing with Vitest, containerization with Docker & live deployment'
    ],
    ARRAY['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Supabase', 'PostgreSQL', 'Docker', 'Vitest'],
    '[
      {"group": "Customer Storefront & Ordering", "items": ["Product catalogue & category browsing", "Persistent shopping cart", "Customer checkout & details collection", "Delivery fee validation for campus/collection", "Bank transfer ordering workflow", "WhatsApp receipt sharing"]},
      {"group": "Administration & Security", "items": ["Protected administrative dashboard & admin authentication", "Product & product image management", "Order management, verification & customer order records", "Configurable payment settings", "Checkout protection, rate limiting & CAPTCHA challenge"]}
    ]'::jsonb,
    ARRAY[
      'Designed relational PostgreSQL tables on Supabase separating public catalogue reads from protected order verification and admin operations.',
      'Implemented multi-layered checkout abuse prevention combining CAPTCHA challenges, server-enforced rate limiting, and delivery fee validation before order creation.',
      'Built a persistent client cart synchronized cleanly with real-time product availability and dynamic bank-transfer payment configuration.'
    ],
    'https://dukas.com.ng',
    'https://github.com/yk-ade/Dukas',
    'Live & Deployed',
    'cobalt',
    '/assets/dukas-showcase.webp',
    false,
    NULL,
    true,
    1
  ),
  (
    'purpose-space-digital-agency',
    '02',
    'Purpose Space Digital Agency',
    'Client-Oriented Business Web Application',
    'Digital agency website & admin dashboard',
    'Purpose Space Digital Agency',
    'A professional digital agency website and management dashboard engineered to showcase digital services, establish brand credibility, capture qualified client enquiries, and streamline WhatsApp communication.',
    'Clarity, conversion, and brand presence for a modern digital agency.',
    'Digital service businesses need more than a static brochure: they need fast, search-optimized service positioning, transparent pricing structure, frictionless enquiry capture, and direct WhatsApp escalation backed by an internal administrative dashboard.',
    'Sole Developer (End-to-End Implementation)',
    ARRAY[
      'Complete frontend architecture in React, TypeScript & Tailwind CSS',
      'Service showcase, portfolio presentation & pricing structure UI',
      'Contact & project enquiry workflow with direct WhatsApp integration',
      'Technical SEO optimization & responsive cross-device layout',
      'Interactive motion polish & internal administrative dashboard'
    ],
    ARRAY['React', 'TypeScript', 'Tailwind CSS'],
    '[
      {"group": "Client-Facing Experience", "items": ["Structured service showcase", "Project portfolio presentation", "Pricing section", "Contact and enquiry form", "Direct WhatsApp integration", "Responsive design & polished UI animations"]},
      {"group": "Operations & Visibility", "items": ["Administrative dashboard", "Search engine optimization (SEO) metadata & semantic structure"]}
    ]'::jsonb,
    ARRAY[
      'Architected reusable TypeScript UI components styled with Tailwind CSS for consistent responsive typography and spacing across mobile and desktop viewports.',
      'Combined structured enquiry forms with instant WhatsApp handoff to shorten response times for prospective agency clients.',
      'Integrated an administrative dashboard alongside SEO-ready semantic markup for long-term operational maintainability.'
    ],
    NULL,
    NULL,
    'Live & Deployed',
    'sage',
    NULL,
    true,
    'Live URL, GitHub repository link, and verified screenshots can be attached directly from Admin Dashboard -> Projects.',
    true,
    2
  ),
  (
    'rectem-student-information-management-system',
    '03',
    'RECTEM Student Information Management System',
    'Final-Year Academic Software Engineering Project',
    'Full-stack student information & academic records system',
    'Redeemer''s College of Technology and Management (RECTEM)',
    'A centralized web-based platform built to manage student registration, 24-unit capped course registration, academic records, Excel examination result uploads, and automatic GPA/CGPA computation.',
    'Structured academic records, automated GPA/CGPA & role-based administration.',
    'Manual or disconnected spreadsheet handling of student bio-data, course unit limits, and semester examination grading introduces calculation errors and delays result publishing. This platform unifies student self-service registration and result viewing with administrative programme management and batch result processing.',
    'Lead / Sole Final-Year Developer',
    ARRAY[
      'Relational MySQL database modeling for departments, programmes, courses, students & results',
      'Student authentication, profile management & profile photo upload handling',
      'Course registration workflow enforcing the strict 24-credit-unit maximum constraint',
      'Automated semester GPA and cumulative CGPA calculation engine',
      'Administrative dashboard with role-based access control & department/level filtering',
      'Batch Excel examination result upload parser & printable result reports',
      'AI-powered error assistance and automated student performance comments/notifications'
    ],
    ARRAY['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'XAMPP'],
    '[
      {"group": "Student Portal", "items": ["Student registration & authentication", "Profile management with profile picture uploads", "Course registration enforcing 24-unit maximum limit", "Examination result viewing with automatic GPA & CGPA calculation"]},
      {"group": "Administrative Suite", "items": ["Role-based access control & admin dashboard", "Department, programme & course management", "Individual & batch Excel examination result uploads", "Student filtering by department and academic level", "Formatted result reports & printing"]},
      {"group": "AI-Assisted Capabilities", "items": ["AI-powered error assistance", "Automated academic performance comments & notifications"]}
    ]'::jsonb,
    ARRAY[
      'Modeled normalized relational tables in MySQL linking faculties/departments, programmes, academic levels, course credit units, enrollments, and grade points.',
      'Enforced server-side validation rules capping per-semester course registration at 24 credit units and computing weighted grade points for accurate GPA and CGPA output.',
      'Built administrative batch ingestion for Excel result sheets alongside printable result statements and AI-assisted error/performance feedback.'
    ],
    NULL,
    NULL,
    'Completed Academic System',
    'sand',
    NULL,
    true,
    'Actual interface screenshots and GitHub repository URL can be attached via Admin Dashboard -> Projects.',
    true,
    3
  )
ON CONFLICT (slug) DO NOTHING;

-- 3. TECHNICAL SKILLS
INSERT INTO public.skills (category, name, level_label, sort_order)
VALUES
  -- Programming Languages
  ('Programming Languages', 'Python', 'Intermediate', 1),
  ('Programming Languages', 'JavaScript', 'Intermediate', 2),
  ('Programming Languages', 'TypeScript', 'Intermediate', 3),
  ('Programming Languages', 'HTML', 'Advanced', 4),
  ('Programming Languages', 'CSS', 'Advanced', 5),
  -- Frameworks & Libraries
  ('Frameworks & Libraries', 'React', NULL, 1),
  ('Frameworks & Libraries', 'Node.js', NULL, 2),
  ('Frameworks & Libraries', 'Next.js', NULL, 3),
  ('Frameworks & Libraries', 'Vite', NULL, 4),
  ('Frameworks & Libraries', 'Tailwind CSS', NULL, 5),
  -- Databases & Backend
  ('Databases & Backend', 'MySQL', NULL, 1),
  ('Databases & Backend', 'PostgreSQL', NULL, 2),
  ('Databases & Backend', 'Supabase', NULL, 3),
  ('Databases & Backend', 'Firebase', NULL, 4),
  -- Other Technical Skills
  ('Other Technical Skills', 'Git and GitHub', NULL, 1),
  ('Other Technical Skills', 'REST API development and integration', NULL, 2),
  ('Other Technical Skills', 'Database design and management', NULL, 3),
  ('Other Technical Skills', 'Authentication and authorization', NULL, 4),
  ('Other Technical Skills', 'AI integration', NULL, 5),
  ('Other Technical Skills', 'Docker', NULL, 6),
  ('Other Technical Skills', 'Deployment and hosting', NULL, 7),
  -- Areas of Strength
  ('Areas of Strength', 'Frontend development', NULL, 1),
  ('Areas of Strength', 'Backend development', NULL, 2),
  ('Areas of Strength', 'Database design', NULL, 3),
  ('Areas of Strength', 'UI implementation', NULL, 4),
  ('Areas of Strength', 'System architecture', NULL, 5),
  ('Areas of Strength', 'Debugging and problem-solving', NULL, 6),
  ('Areas of Strength', 'API development and integration', NULL, 7),
  ('Areas of Strength', 'Deployment and hosting', NULL, 8),
  ('Areas of Strength', 'AI integration', NULL, 9),
  -- Development Tools
  ('Development Tools', 'Visual Studio Code', NULL, 1),
  ('Development Tools', 'GitHub', NULL, 2),
  ('Development Tools', 'XAMPP', NULL, 3),
  ('Development Tools', 'Postman', NULL, 4),
  ('Development Tools', 'Supabase', NULL, 5),
  ('Development Tools', 'Vercel', NULL, 6),
  ('Development Tools', 'Render', NULL, 7);

-- 4. SERVICES (14 Core Software Development + 2 Digital Marketing Services)
INSERT INTO public.services (service_group, title, description, deliverables, sort_order)
VALUES
  ('software_development', 'Business Website Development', 'Professional, credible websites tailored to establish trust, communicate your value proposition, and convert visitors into enquiries.', ARRAY['Responsive multi-page or editorial single-page build', 'Enquiry & WhatsApp conversion flows', 'Search-ready metadata & deployment'], 1),
  ('software_development', 'Web Application Development', 'Interactive, database-backed web applications built with modern React, TypeScript, and secure cloud backend infrastructure.', ARRAY['Frontend & backend architecture', 'Role-based user flows', 'Production cloud deployment'], 2),
  ('software_development', 'E-Commerce Website Development', 'Practical online storefronts and ordering workflows with catalogue management, persistent carts, checkout protection, and order verification.', ARRAY['Product catalogue & cart system', 'Payment / transfer & receipt workflows', 'Store admin & order dashboard'], 3),
  ('software_development', 'Custom Software Development', 'Tailored software systems designed around your organization''s operational workflows, business rules, and data management needs.', ARRAY['Requirements discovery & specification', 'Custom business logic & data layer', 'Testing & handover documentation'], 4),
  ('software_development', 'Dashboard & Admin Panel Development', 'Clean internal tools and administrative panels for managing users, records, inventory, orders, and operational reporting.', ARRAY['Protected admin authentication', 'CRUD workflows & data filtering', 'Printable views & export support'], 5),
  ('software_development', 'Personal Portfolio Websites', 'Distinctive, high-credibility portfolios for professionals, founders, and creatives who want to stand out from generic templates.', ARRAY['Bespoke editorial layout & motion', 'CMS / admin content editing', 'Custom domain setup support'], 6),
  ('software_development', 'Landing Page Development', 'Focused, fast-loading campaign and product landing pages built for clear messaging, mobile responsiveness, and lead capture.', ARRAY['Conversion-focused layout', 'Fast Core Web Vitals performance', 'Direct lead / enquiry integration'], 7),
  ('software_development', 'Website Redesign', 'Modernizing outdated, slow, or hard-to-navigate websites with refined visual hierarchy, clean code, and full mobile responsiveness.', ARRAY['UX & visual audit', 'Modern responsive rebuild', 'Content & SEO preservation'], 8),
  ('software_development', 'Database Design & Management', 'Structured relational schemas in PostgreSQL, Supabase, or MySQL with clean relationships, constraints, indexes, and access policies.', ARRAY['Normalized schema architecture', 'Row Level Security & permissions', 'Migrations & query optimization'], 9),
  ('software_development', 'API Development & Integration', 'Connecting frontend interfaces with REST APIs, authentication providers, messaging workflows, and AI-assisted services.', ARRAY['REST endpoint design & integration', 'Third-party service connections', 'Validation & error handling'], 10),
  ('software_development', 'UI Implementation', 'Translating design references and wireframes into pixel-accurate, accessible, responsive React and Tailwind CSS interfaces.', ARRAY['Component-driven TypeScript UI', 'Refined interaction & motion', 'Cross-device responsiveness'], 11),
  ('software_development', 'Web Hosting & Deployment', 'Configuring reliable cloud hosting, SSL certificates, environment variables, Docker containers, and custom domains.', ARRAY['Vercel / Render / Supabase setup', 'Custom domain & DNS configuration', 'Production environment hardening'], 12),
  ('software_development', 'Website Maintenance & Technical Support', 'Ongoing updates, bug fixes, content adjustments, dependency upkeep, and operational support after launch.', ARRAY['Bug diagnosis & resolution', 'Feature updates & content care', 'Uptime & security checks'], 13),
  ('software_development', 'Technical Consulting', 'Practical guidance on scoping software ideas, choosing cost-effective technology stacks, and planning realistic MVP roadmaps.', ARRAY['Requirements breakdown', 'Architecture & stack recommendation', 'Cost-aware delivery roadmap'], 14),
  -- Additional Digital Services (Distinct Category)
  ('digital_marketing', 'Basic SEO Setup', 'Foundational on-page search engine optimization so prospective clients can discover your business organically.', ARRAY['Semantic headings, titles & Open Graph tags', 'Sitemap.xml & robots.txt configuration', 'Page speed & indexing readiness'], 15),
  ('digital_marketing', 'Instagram & Facebook Advertising Management', 'Targeted Meta ad campaign setup and management to support product launches, local awareness, and client acquisition.', ARRAY['Campaign structure & audience targeting', 'Ad creative placement & copy alignment', 'Performance monitoring & iteration'], 16);

-- 5. PROFESSIONAL EXPERIENCE
INSERT INTO public.experiences (company, position, period_label, track_note, responsibilities, is_primary_software_role, sort_order)
VALUES
  (
    'FlyOnSafeAir Web Logistics Limited',
    'Web Development Intern',
    'Four Months',
    'Primary Software & Web Engineering Track',
    ARRAY[
      'Web development and frontend application implementation',
      'UI implementation with responsive cross-device layouts',
      'Database management and backend data handling',
      'Direct client communication, requirements gathering, and project planning',
      'Application deployment, hosting configuration, and ongoing technical support/maintenance'
    ],
    true,
    1
  ),
  (
    'Hanmark Nigeria Limited',
    'Network Engineering Intern',
    'Started August 2026',
    'Complementary Systems & Network Infrastructure Background',
    ARRAY[
      'Hands-on technical support and system troubleshooting',
      'Network configuration and connectivity setup',
      'Hardware installation and physical infrastructure support'
    ],
    false,
    2
  );

-- 6. EDUCATION
INSERT INTO public.education (institution, short_name, qualification, completion_year, grade, cgpa, notes, sort_order)
VALUES
  (
    'Redeemer''s College of Technology and Management',
    'RECTEM',
    'National Diploma in Computer Science',
    '2026',
    'Upper Credit',
    '3.10 / 4.00',
    'Focused on software development fundamentals, relational databases, data structures, and full-stack academic capstone engineering.',
    1
  );
