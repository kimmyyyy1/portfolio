export type ProjectCategory =
  | 'All'
  | 'Laravel & PHP'
  | 'Mobile & PWA'
  | 'Analytics & APIs';

export type ProjectId =
  | 'nas-student-portal'
  | 'nas-intranet'
  | 'nas-monitoring'
  | 'nas-ticketing'
  | 'pilafree'
  | 'mindmaster';

export interface ProjectItem {
  id: ProjectId;
  indexLabel: string;
  client: string;
  previewDomain: string;
  screenshotUrl: string;
  imagePosition?: string;
  statusBadge?: string;
  liveUrl?: string;
  slug: string;
  title: string;
  shortTitle: string;
  role: string;
  timeline: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  tagline: string;
  overview: string;
  problemSolved: string;
  architectureHighlights: string[];
  verifiedModules: string[];
  techStack: string[];
  highlights: string[];
  repoUrl?: string;
  repoLabel?: string;
  accentColor: 'emerald' | 'amber' | 'sky' | 'violet' | 'rose';
  metrics: { label: string; value: string }[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: 'emerald' | 'sky' | 'amber' | 'violet';
  iconName: 'server' | 'smartphone' | 'database' | 'shield';
  items: { name: string; context: string }[];
}

export interface ImpactStat {
  label: string;
  value: string;
  detail: string;
  accent: 'emerald' | 'sky' | 'amber' | 'violet';
}

export interface EcosystemNode {
  id: 'intranet' | 'student-portal' | 'monitoring' | 'ticketing';
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  connectsTo: string[];
  syncContract: string;
  authProtocol: string;
  dataFlow: string;
  accent: 'sky' | 'emerald' | 'amber' | 'violet';
}

export const TECH_MARQUEE_ITEMS: string[] = [
  'Laravel 13',
  'PHP 8.3',
  'Livewire 4',
  'Tailwind CSS v4',
  'Capacitor 8',
  'PWA / Service Worker',
  'MySQL',
  'Google OAuth SSO',
  'Chart.js',
  'Spatie RBAC',
  'DomPDF',
  'PhpSpreadsheet',
  'Alpine.js',
  'REST Sync APIs',
  'Web Speech API',
  'Unity 2D',
  'C# (.NET)',
  'cPanel',
  'Docker & Render',
];

export const PROFILE = {
  name: 'Kim Medrano',
  initials: 'KM',
  avatarUrl: '/kim-portrait.jpg',
  role: 'Full-Stack Web & Mobile Developer',
  headline:
    'I design and ship live client & civic-tech platforms across Web, PWA, and Mobile.',
  subheadline:
    'Full-stack engineer focused on Laravel, Livewire, PHP MVC, Tailwind CSS, and cross-system integrations—delivering live client systems for the National Academy of Sports alongside PilaFree, a public health virtual queue & SMS platform.',
  email: 'kimmedrano25@gmail.com',
  githubUrl: 'https://github.com/kimmyyyy1',
  githubHandle: '@kimmyyyy1',
  location: 'Philippines',
  availability: 'Open to Full-Time & Freelance Opportunities',
  // CUSTOMIZE: Add your LinkedIn URL, phone number, or live demo URLs below when ready
  linkedinUrl: 'https://www.linkedin.com/in/kim-medrano/',
  phone: '',
  education: {
    school: 'Tarlac State University',
    capstone: 'MindMaster — Multi-Grid Sudoku Android Game (Unity 2D & C#)',
  },
  resumeSummary:
    'Full-Stack Web & Mobile Developer experienced in architecting, securing, deploying, and managing multi-app client ecosystems on cPanel (domains, SSL, MySQL, cron jobs) for the National Academy of Sports plus PilaFree (public healthcare queue & SMS system) using Laravel (12–13), Livewire (3–4), PHP 8.2–8.3, MySQL, Tailwind CSS, Alpine.js, Capacitor (Android/iOS), Docker, and RESTful Sync APIs.',
  engineeringPrinciples: [
    {
      title: 'End-to-End Ownership',
      description:
        'From database schema and RBAC policies to responsive UI, PDF/Excel exports, cPanel hosting/deployment, and Android/PWA packaging.',
    },
    {
      title: 'Security & Auditability First',
      description:
        'Built-in firewall rules, active session tracking, login attempt monitoring, OTP/SSO flows, and activity audit trails.',
    },
    {
      title: 'Connected Systems, Zero Silos',
      description:
        'Hardened REST sync endpoints and SSO handoffs linking student records, agency KPIs, and staff operations.',
    },
  ],
};

export const IMPACT_STATS: ImpactStat[] = [
  {
    value: '6 Shipped Systems',
    label: 'Client, Civic & Capstone',
    detail: '4 NAS Portals · PilaFree · MindMaster Capstone',
    accent: 'emerald',
  },
  {
    value: 'Web + PWA + Mobile',
    label: 'Multi-Platform Delivery',
    detail: 'Responsive web apps, Service Worker PWA & Capacitor 8',
    accent: 'sky',
  },
  {
    value: 'Laravel 12–13 & PHP 8.3',
    label: 'Modern Stack',
    detail: 'Livewire 3–4, Tailwind v4, Alpine.js, Chart.js & MySQL',
    accent: 'amber',
  },
  {
    value: 'Cross-System Sync APIs',
    label: 'Unified Architecture',
    detail: 'REST sync controllers, Google OAuth & SSO autologin',
    accent: 'violet',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nas-student-portal',
    indexLabel: '01',
    client: 'National Academy of Sports (Client)',
    previewDomain: 'sais.nas.edu.ph',
    screenshotUrl: '/projects/student-portal.png',
    liveUrl: 'https://sais.nas.edu.ph',
    slug: 'nas_student_portal',
    title: 'NAS Student-Athlete Information System (SAIS)',
    shortTitle: 'Student Portal',
    role: 'Lead Full-Stack & Mobile Developer',
    timeline: 'Live Client System · Web + Android/iOS',
    categories: ['Laravel & PHP', 'Mobile & PWA'],
    tagline:
      'Live client student-athlete lifecycle, admissions, digital ID, athletics & medical platform with native Capacitor mobile builds.',
    overview:
      'A live production Student-Athlete Information System (SAIS) and Admissions Portal engineered for the National Academy of Sports with Laravel 13, Livewire 3, and Capacitor 8. It manages every stage from online application review and continuing enrollment to academic grading, athletic assessments, digital ID generation, and security telemetry.',
    problemSolved:
      'Replaced fragmented spreadsheets and manual registrar clearance steps with one centralized, role-aware portal connecting applicants, student-athletes, teachers, registrars, medical staff, and coaches.',
    architectureHighlights: [
      'Modular Laravel 13 + Livewire 3 reactive tables for Admissions Masterlist, Application Review, Enrollment Document Review, Grades, Attendance, and Schedules.',
      'Capacitor 8 hybrid packaging (@capacitor/android & @capacitor/ios) pointing to sais.nas.edu.ph with local/push notifications alongside Laravel Sanctum API tokens.',
      'Dedicated Security Control Center tracking login attempts, active sessions, firewall rules, and OTP/SSO autologin flows.',
      'Automated IntranetSyncController API exposing verified student and enrollment summaries to the central NAS Intranet.',
      'Deployed and managed on cPanel hosting (custom subdomain, SSL, MySQL database, and production environment configuration).',
    ],
    verifiedModules: [
      'Admissions Masterlist & Applicant Status Monitor',
      'Continuing & Official Enrollment Workflows',
      'Digital ID Card Generator (html-to-image / html2canvas)',
      'Grades, Attendance, Sections & Schedules Manager',
      'SASS Assessment (Short Grit Scale) & Training Plans',
      'Palaro & SSTAS Medalist / Activity Tracking',
      'Medical Records & Registrar Announcements Board',
      'Security Control Center (Firewall, Active Sessions, Audit Logs)',
      'DomPDF & PhpSpreadsheet / XLSX Report Exports',
    ],
    techStack: [
      'Laravel 13',
      'PHP 8.3',
      'Livewire 3',
      'Tailwind CSS',
      'Alpine.js',
      'Capacitor 8 (Android/iOS)',
      'Laravel Sanctum',
      'Spatie MediaLibrary',
      'DomPDF',
      'PhpSpreadsheet',
      'cPanel',
    ],
    highlights: [
      'Live in production at sais.nas.edu.ph',
      '28 Eloquent models & 45+ specialized controllers',
      'Capacitor 8 Android/iOS + Digital ID & XLSX exports',
    ],
    repoUrl: 'https://github.com/kimmyyyy1/nas_student_portal',
    repoLabel: 'kimmyyyy1/nas_student_portal',
    accentColor: 'emerald',
    metrics: [
      { label: 'Models & Modules', value: '28 Models' },
      { label: 'Livewire Components', value: '17 Reactive' },
      { label: 'Deployment', value: 'sais.nas.edu.ph' },
    ],
  },
  {
    id: 'nas-intranet',
    indexLabel: '02',
    client: 'National Academy of Sports (Client)',
    previewDomain: 'intranet.nas.edu.ph',
    screenshotUrl: '/projects/intranet.png',
    liveUrl: 'https://intranet.nas.edu.ph',
    slug: 'nas-intranet-main',
    title: 'NAS Intranet Portal & Campus Operations Hub',
    shortTitle: 'Intranet Hub',
    role: 'Full-Stack & PWA Systems Architect',
    timeline: 'Live Client System · Web + PWA + Android',
    categories: ['Mobile & PWA', 'Analytics & APIs'],
    tagline:
      'Live installable PWA operations hub unifying organizational charts, DTR, facility reservations, helpdesk, AI chat, and cross-system APIs.',
    overview:
      'The live central internal operations portal for the National Academy of Sports built on a lightweight, high-speed custom PHP MVC architecture with Progressive Web App (Service Worker + offline fallback) and cross-platform/Android app wrappers.',
    problemSolved:
      'Centralized scattered internal communications, org chart updates, DTR monitoring, facility booking, and cross-portal logins into one Google Workspace SSO-authenticated workspace (@nas.edu.ph).',
    architectureHighlights: [
      'Custom PHP MVC architecture with clean separation of Controllers, Models, and Service integrations (GoogleAuthService, MailService, AiService).',
      'Cross-system API bridge via StudentPortalApi and MonitoringSystemApi pulling real-time institutional data into unified executive views.',
      'Canonical Org Chart slot-pinning engine with personnel profile editing and avatar upload/removal.',
      'Installable PWA (manifest.webmanifest, sw.js, offline.html) plus cron-driven daily event notifications.',
      'Production deployment and server administration via cPanel (subdomain routing, SSL, MySQL, and scheduled cron jobs).',
    ],
    verifiedModules: [
      'Interactive Organizational Chart (Canonical Slot Pinning & Avatars)',
      'Google OAuth SSO (@nas.edu.ph) & Login Log Auditing',
      'Daily Time Record (DTR) & Employee Profile Management',
      'Campus Facility Reservations & Internal Helpdesk',
      'Official NAS Calendar & Automated Cron Notifications',
      'Document & Forms Repository',
      'Integrated AI Assistant Chat (AiChatController / AiService)',
      'Cross-System Sync (StudentPortalApi & MonitoringSystemApi)',
    ],
    techStack: [
      'Custom PHP MVC',
      'MySQL',
      'PWA (Service Worker)',
      'Android & Cross-Platform App',
      'Google OAuth SSO',
      'AI Chat Integration',
      'Cron Automation',
      'cPanel',
    ],
    highlights: [
      'Live in production at intranet.nas.edu.ph',
      'Installable PWA with offline fallback & app shortcuts',
      'Google Workspace SSO + cross-system API bridge',
    ],
    repoUrl: 'https://github.com/kimmyyyy1/nas-intranet',
    repoLabel: 'kimmyyyy1/nas-intranet',
    accentColor: 'sky',
    metrics: [
      { label: 'Delivery', value: 'Web + PWA + App' },
      { label: 'Auth', value: 'Google OAuth SSO' },
      { label: 'Deployment', value: 'intranet.nas.edu.ph' },
    ],
  },
  {
    id: 'nas-monitoring',
    indexLabel: '03',
    client: 'National Academy of Sports (Client)',
    previewDomain: 'monitoringandevaluation.nas.edu.ph',
    screenshotUrl: '/projects/monitoring.png',
    liveUrl: 'https://monitoringandevaluation.nas.edu.ph',
    slug: 'monitoring-system',
    title: 'TrackNAS — Agency Performance Monitoring & Evaluation',
    shortTitle: 'TrackNAS M&E',
    role: 'Full-Stack Laravel Developer',
    timeline: 'Live Client System · Executive KPIs',
    categories: ['Laravel & PHP', 'Analytics & APIs'],
    tagline:
      'Live executive KPI scorecard, Budget & Accountability (BAR) reporting, and physical accomplishments tracker with hardened sync API.',
    overview:
      'TrackNAS is the live institutional Monitoring & Evaluation portal built for the National Academy of Sports using Laravel 12, Livewire 4, Alpine.js, and Bootstrap 5. Designed for agency leadership and planning officers to track fiscal year targets versus actual physical accomplishments.',
    problemSolved:
      'Eliminated manual consolidation of quarterly Budget & Accountability Reports (BAR) and enabled real-time visibility into agency targets (OC-1 to OP-3) and cumulative performance.',
    architectureHighlights: [
      'Fiscal Year KPI dashboard supporting Cumulative and Quarterly tabs with clean target-vs-actual master tables.',
      'Dedicated data models for Athletes Trained, OC-1 Learning Standards, Medals, Retention, Facilities, and Programs.',
      'Hardened MonitoringSyncController REST API exposing OC-1 learning standards and KPI summaries to the NAS Intranet.',
      'Spatie Export integration for standardized agency reporting deliverables.',
      'Deployed and maintained in production via cPanel (subdomain, SSL, PHP environment, and MySQL database management).',
    ],
    verifiedModules: [
      'Executive KPI Scorecards (OC-1 to OP-3) & FY Filters',
      'Cumulative & Quarterly Performance Views',
      'BAR (Budget & Accountability) Reports',
      'Athletes Trained & Medal Accomplishments Tracking',
      'OC-1 Learning Standards & Retention Reports',
      'Facility & Program Performance Targets',
      'Master Data Tables with Toggleable Breakdowns',
      'Hardened MonitoringSyncController API',
    ],
    techStack: [
      'Laravel 12',
      'PHP 8.2',
      'Livewire 4',
      'Bootstrap 5',
      'Alpine.js',
      'Vite',
      'Spatie Export',
      'REST Sync API',
      'cPanel',
    ],
    highlights: [
      'Live in production at monitoringandevaluation.nas.edu.ph',
      'Cumulative & quarterly FY KPI scorecards (OC-1 to OP-3)',
      'Hardened REST sync API for executive dashboards',
    ],
    repoUrl: 'https://github.com/kimmyyyy1/nas-monitoring',
    repoLabel: 'kimmyyyy1/nas-monitoring',
    accentColor: 'amber',
    metrics: [
      { label: 'KPI Models', value: '9 Specialized' },
      { label: 'Reporting', value: 'BAR + Scorecards' },
      { label: 'Deployment', value: 'TrackNAS Live' },
    ],
  },
  {
    id: 'nas-ticketing',
    indexLabel: '04',
    client: 'National Academy of Sports (Client · Collaboration)',
    previewDomain: 'local-preview · pending deployment',
    screenshotUrl: '/projects/ticketing.png',
    slug: 'ticketing-system',
    title: 'NAS Materials Ticketing & Inventory System',
    shortTitle: 'Ticketing & Inventory',
    role: 'Full-Stack Co-Developer (Collaboration)',
    timeline: 'Collaborative Client System · Pending Deployment',
    categories: ['Laravel & PHP', 'Analytics & APIs'],
    tagline:
      'Departmental materials ticketing, stock movement inventory, damage reporting, RBAC permissions, and Chart.js analytics.',
    overview:
      'An internal materials service desk and supply/equipment inventory platform developed in collaboration for the National Academy of Sports using Laravel 13, Livewire 4, and Tailwind CSS v4. It streamlines item requests, stock movement auditing, damage reports, and departmental fulfillment with strict role-based permissions.',
    problemSolved:
      'Replaced paper request slips and untracked stock deductions with a live ticketing workflow linked directly to inventory stock movements and exportable audit reports.',
    architectureHighlights: [
      'Reactive Livewire 4 TicketForm linking service requests to multi-item TicketItem allocations and automatic StockMovement logs.',
      'Fine-grained Role-Based Access Control (Spatie Permission) and complete action traceability (Spatie Activitylog).',
      'Interactive analytics dashboard built with Chart.js for request volume, stock levels, and department utilization.',
      'One-click PDF (DomPDF) and Excel (Maatwebsite Excel) report generation for property custodians.',
    ],
    verifiedModules: [
      'Service & Equipment Request Ticketing (Livewire TicketForm)',
      'Inventory Item Catalog & Category Management',
      'Automated Stock Movement & Ledger History',
      'Damage Reporting & Department Tracking',
      'RBAC User & Role Management (Spatie Permission)',
      'Full System Activity Audit Log (Spatie Activitylog)',
      'Chart.js Operations Dashboard & Notifications',
      'PDF & Excel Export Engine (DomPDF + Maatwebsite Excel)',
    ],
    techStack: [
      'Laravel 13',
      'PHP 8.3',
      'Livewire 4',
      'Tailwind CSS v4',
      'Alpine.js',
      'Chart.js',
      'Spatie Permission',
      'Spatie Activitylog',
      'DomPDF',
      'Maatwebsite Excel',
    ],
    highlights: [
      'Collaborative client build · Linked ticketing & stock ledger',
      'RBAC permissions + full Spatie activity audit trail',
      'Chart.js analytics with PDF & Excel exports',
    ],
    repoUrl: 'https://github.com/kimmyyyy1/ticketing-system',
    repoLabel: 'kimmyyyy1/ticketing-system',
    accentColor: 'violet',
    metrics: [
      { label: 'Core Stack', value: 'Laravel 13 + LW 4' },
      { label: 'Governance', value: 'RBAC + Audit Log' },
      { label: 'Status', value: 'Pending Deployment' },
    ],
  },
  {
    id: 'pilafree',
    indexLabel: '05',
    client: 'Civic-Tech · Public Health Initiative',
    previewDomain: 'pilafree.onrender.com',
    screenshotUrl: '/projects/pilafree.png',
    liveUrl: 'https://pilafree.onrender.com',
    slug: 'pilafree',
    title: 'PilaFree — RHU & Public Clinic Virtual Queue System',
    shortTitle: 'PilaFree',
    role: 'Full-Stack Developer & System Designer',
    timeline: 'Live Web App · Civic-Tech Healthcare',
    categories: ['Laravel & PHP', 'Analytics & APIs'],
    tagline:
      'Virtual clinic queuing, live TV voice-announcement board, Libreng Gamot inventory tracker, and keypad SMS gateway for Philippine Rural Health Units.',
    overview:
      'PilaFree is a live civic-tech health center platform built with Laravel 12, PHP 8.2, Blade, and Tailwind CSS v4—containerized with Docker and deployed on Render. It replaces pre-dawn physical lines in Philippine Rural Health Units (RHUs) with online & SMS ticketing, priority lanes, a speaking TV monitor board, and transparent free medicine inventory.',
    problemSolved:
      'Eliminated 3:00 AM physical clinic queues for patients—especially Senior Citizens, PWDs, and expectant mothers—while giving citizens real-time visibility into free medicine stock before traveling to the health center.',
    architectureHighlights: [
      'Multi-station Laravel 12 MVC workflow spanning QueueController (Digital Kiosk), DisplayController (/tv Board), DoctorController (/doctor Station), and SmsController.',
      'Priority Lane queue numbering (e.g., OPD-P01) automatically prioritizing Senior Citizens (60+), PWDs, pregnant patients, and infants with wait-time estimation.',
      'Fullscreen TV Waiting Room Board (/tv) powered by real-time polling, audio chimes, and Web Speech API voice announcements.',
      'Doctor & Nurse terminal (/doctor) with one-click Call Next / Repeat / No-Show controls and automated Libreng Gamot stock deduction upon dispensing, plus Semaphore/Twilio SMS syntax support.',
    ],
    verifiedModules: [
      'Digital Kiosk & Online Queue Ticket Registration (/)',
      'Express Priority Lane Engine (Senior, PWD, Pregnant)',
      'TV Waiting Room Board (/tv) with Audio Chime & Speech Synthesis',
      'Doctor & Nurse Station Terminal (/doctor)',
      'Transparent "Libreng Gamot" Inventory Tracker (/medicines)',
      'Auto-Deducting Medicine Dispensing (Dispense & Medicine Models)',
      'Inbound/Outbound SMS Gateway (/sms/simulate · PILA / STATUS / GAMOT)',
      'Dockerized Production Deployment on Render',
    ],
    techStack: [
      'Laravel 12',
      'PHP 8.2',
      'Blade',
      'Tailwind CSS v4',
      'Vite',
      'Web Speech API',
      'SMS Webhook (Semaphore/Twilio)',
      'Docker',
      'Render',
    ],
    highlights: [
      'Live on Render at pilafree.onrender.com',
      'Web + TV Voice Board + Keypad SMS (PILA / STATUS / GAMOT)',
      'Auto-deducting Libreng Gamot inventory & priority lanes',
    ],
    repoUrl: 'https://github.com/kimmyyyy1/pilafree',
    repoLabel: 'kimmyyyy1/pilafree',
    accentColor: 'rose',
    metrics: [
      { label: 'Core Stations', value: '5 Terminals' },
      { label: 'Channels', value: 'Web + TV + SMS' },
      { label: 'Deployment', value: 'Render (Docker)' },
    ],
  },
  {
    id: 'mindmaster',
    indexLabel: '06',
    client: 'Tarlac State University (Capstone Project)',
    previewDomain: 'Mindmaster.apk · Unity 2D Android',
    statusBadge: 'Android APK',
    screenshotUrl: '/projects/mindmaster.jpg',
    imagePosition: 'object-[center_22%]',
    slug: 'mindmaster',
    title: 'MindMaster — Multi-Grid Sudoku Android Game',
    shortTitle: 'MindMaster',
    role: 'Capstone Co-Developer (Unity & C#)',
    timeline: 'TSU Capstone · Android Mobile Game',
    categories: ['Mobile & PWA'],
    tagline:
      'Adaptive multi-grid (4×4, 6×6 & 9×9) Sudoku mobile puzzle game built with Unity 2D and C# as our Tarlac State University capstone project.',
    overview:
      'MindMaster is an Android mobile logic game built in Unity 2019.4 (2D) and C# for our Tarlac State University capstone project. Designed for progressive cognitive training, it supports 4×4, 6×6, and 9×9 Sudoku boards with user profiles, interactive pencil notes, smart hints, mistake limits, and per-grid player statistics.',
    problemSolved:
      'Bridged beginner and advanced puzzle players in one offline-ready Android app by pairing bite-sized 4×4 and 6×6 training grids with classic 9×9 Sudoku, guided video tutorials, and real-time progress tracking.',
    architectureHighlights: [
      'Dedicated C# board engines (FourByFourBoard.cs, SixBySixBoard.cs, Board.cs) with procedural puzzle generation, difficulty slider scaling, and SudokuCell state controllers.',
      'Stack-based move history (Stack<(int row, int col, int prevValue)>) supporting instant Undo, Erase, and toggleable Pencil Notes mode.',
      'Dual-canvas hint highlight system (highlightCanvas / originalGridCanvas) with a 3-hint confirmation guard and real-time mistake tracking.',
      'Multi-scene Unity flow (MainMenu, TutorialScene with VideoPlayer/Tutorial.mp4, and 3 playable grid scenes) plus user account creation and statistics persistence.',
    ],
    verifiedModules: [
      'Three Playable Grid Modes (4×4, 6×6 & 9×9 Sudoku)',
      'Procedural Puzzle Generator & Difficulty Slider',
      'Stack-Based Undo, Erase & Pencil Notes Toggle',
      'Smart 3-Hint Visual Highlight Overlay',
      'Local User Profile Creation & Progress Loader',
      'Per-Grid Statistics (Win Streak, Best Time, Perfect Wins)',
      'Interactive Video Tutorial Scene (Tutorial.mp4)',
      'Compiled Android Release Package (Mindmaster.apk)',
    ],
    techStack: [
      'Unity 2D',
      'C# (.NET)',
      'Android APK',
      'TextMeshPro',
      'PlayerPrefs Persistence',
      '2D UI & Video Engine',
    ],
    highlights: [
      'Tarlac State University Capstone Project',
      '3 playable Sudoku modes (4×4, 6×6 & 9×9) with dynamic difficulty',
      'Stack-based Undo, Pencil Notes, 3-Hint overlay & per-grid stats',
    ],
    accentColor: 'amber',
    metrics: [
      { label: 'Grid Modes', value: '4×4 · 6×6 · 9×9' },
      { label: 'Engine & Lang', value: 'Unity 2D · C#' },
      { label: 'Build Target', value: 'Android APK' },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend & Architecture',
    subtitle: 'Server-side engineering, MVC, and domain modeling',
    accent: 'emerald',
    iconName: 'server',
    items: [
      { name: 'Laravel 12 & 13', context: 'Multi-module institutional apps' },
      { name: 'PHP 8.2 / 8.3 & Custom MVC', context: 'OOP services & controllers' },
      { name: 'Livewire 3 & 4', context: 'Reactive full-stack interfaces' },
      { name: 'REST APIs & Laravel Sanctum', context: 'Cross-system sync & auth' },
      { name: 'MySQL & Eloquent ORM', context: 'Complex relational schemas' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & Mobile',
    subtitle: 'Responsive interfaces, PWAs, and native wrappers',
    accent: 'sky',
    iconName: 'smartphone',
    items: [
      { name: 'Tailwind CSS (v3 & v4)', context: 'Design systems & dark/light UI' },
      { name: 'Alpine.js & Bootstrap 5', context: 'Lightweight DOM interactivity' },
      { name: 'Capacitor 8 (Android / iOS)', context: 'Native builds & notifications' },
      { name: 'PWA & Service Workers', context: 'Offline support & app manifests' },
      { name: 'React, TypeScript & Vite', context: 'Modern SPA & build tooling' },
    ],
  },
  {
    id: 'data',
    title: 'Data, Reporting & Integrations',
    subtitle: 'Analytics, document generation, and external services',
    accent: 'amber',
    iconName: 'database',
    items: [
      { name: 'Chart.js & Executive KPIs', context: 'Scorecards & operational charts' },
      { name: 'DomPDF & html-to-image', context: 'Digital IDs & printable forms' },
      { name: 'Maatwebsite Excel / PhpSpreadsheet', context: 'Masterlists & BAR exports' },
      { name: 'Google OAuth SSO & SMS Gateways', context: 'Identity & Semaphore/Twilio' },
      { name: 'AI Chat & Web Speech API', context: 'Assistants & TV voice callers' },
    ],
  },
  {
    id: 'security',
    title: 'Security, Auth & DevOps',
    subtitle: 'Access control, auditing, and production readiness',
    accent: 'violet',
    iconName: 'shield',
    items: [
      { name: 'Spatie Permission (RBAC)', context: 'Multi-role institutional access' },
      { name: 'Spatie Activitylog & Audit Trails', context: 'Compliance & traceability' },
      { name: 'OTP, SSO Autologin & Sessions', context: 'Active session & firewall rules' },
      { name: 'cPanel Hosting & Deployment', context: 'Production domains, SSL, MySQL & cron' },
      { name: 'Git, Docker & Cloud Deploys', context: 'Staging, Render & Cloudflare Pages' },
    ],
  },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'intranet',
    badge: 'Central Hub',
    title: 'NAS Intranet Portal',
    subtitle: 'Custom PHP MVC · PWA · Google SSO',
    description:
      'Staff entry point uniting Org Chart, DTR, Calendar, Helpdesk, AI Chat, and cross-system APIs.',
    connectsTo: ['StudentPortalApi', 'MonitoringSystemApi'],
    syncContract: 'GoogleAuthService + StudentPortalApi + MonitoringSystemApi',
    authProtocol: 'Google OAuth 2.0 SSO + Session Auditing',
    dataFlow: 'Aggregates live KPIs & student directory snapshots for executive dashboards.',
    accent: 'sky',
  },
  {
    id: 'student-portal',
    badge: 'Academic & Mobile',
    title: 'Student-Athlete Portal (SAIS)',
    subtitle: 'Laravel 13 · Livewire 3 · Capacitor 8',
    description:
      'Manages admissions, enrollment, grades, digital IDs, medical records, and athletic assessments.',
    connectsTo: ['IntranetSyncController'],
    syncContract: 'Api\\IntranetSyncController (Sanctum + Token Auth)',
    authProtocol: 'OTP + SSO Autologin + Active Session Firewall',
    dataFlow: 'Pushes verified student, enrollment, and Palaro/SSTAS status to the Intranet.',
    accent: 'emerald',
  },
  {
    id: 'monitoring',
    badge: 'Executive KPIs',
    title: 'TrackNAS Monitoring',
    subtitle: 'Laravel 12 · Livewire 4 · BAR Reports',
    description:
      'Tracks fiscal year targets, OC-1 learning standards, medals, retention, and physical accomplishments.',
    connectsTo: ['MonitoringSyncController'],
    syncContract: 'Api\\MonitoringSyncController (Hardened Sync Auth)',
    authProtocol: 'Signed API Token & Role-Gated Admin Views',
    dataFlow: 'Streams FY cumulative KPIs and OC-1 learning standards into Intranet scorecards.',
    accent: 'amber',
  },
  {
    id: 'ticketing',
    badge: 'Campus Operations',
    title: 'Materials Ticketing & Inventory',
    subtitle: 'Laravel 13 · Livewire 4 · Chart.js',
    description:
      'Handles departmental service tickets, stock ledger movements, damage reports, and RBAC audit trails.',
    connectsTo: ['RBAC & Stock Ledger'],
    syncContract: 'TicketForm Livewire → StockMovement + Activitylog',
    authProtocol: 'Spatie Permission (RBAC) + Full Audit Trail',
    dataFlow: 'Links service allocations directly to inventory deductions and PDF/Excel reports.',
    accent: 'violet',
  },
];
