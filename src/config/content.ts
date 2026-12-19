export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Our Work' },
  { id: 'industries', label: 'Industries' },
  { id: 'contact', label: 'Contact' },
]

export const allServices = [
  'UI/UX Design',
  'Website Development',
  'Web App Development',
  'Mobile App Development',
  'Digital Media Marketing',
  'Performance Marketing',
  'Graphic Design & Packaging',
  'ERP/CRM/HRMS Development',
  'Automation Tools & Agents',
]

export const heroStates = ['Business Systems', 'Web Platforms', 'Mobile Apps', 'Web Design']

export const audiences = [
  { id: 'startup', title: 'Startups', short: 'From idea to scalable product', text: 'Turn your idea into a scalable digital product with the right strategy, technology and execution.' },
  { id: 'smb', title: 'Small & Medium Businesses', short: 'Automate everyday operations', text: 'Automate everyday operations, improve efficiency and create better customer experiences.' },
  { id: 'growth', title: 'Growing Enterprises', short: 'Connect systems and workflows', text: 'Connect systems, simplify complex workflows and build technology that grows with your organisation.' },
  { id: 'established', title: 'Established Organisations', short: 'Modernise what you already run', text: 'Modernise existing infrastructure and create integrated digital ecosystems.' },
]

export const showcases = [
  {
    id: 'erp',
    tab: 'Business Systems & ERP',
    title: 'Bring your entire business together.',
    text: 'Connect people, processes and information through intelligent business systems. We build integrated ERP and management platforms that simplify everyday operations and improve decision-making.',
    features: ['ERP Development', 'HRMS Solutions', 'CRM Platforms', 'Workflow Automation', 'Business Process Management', 'Custom Dashboards', 'API Integrations'],
    cta: 'Explore Business Systems',
    service: 'ERP/CRM/HRMS Development',
  },
  {
    id: 'web',
    tab: 'Web Platforms',
    title: 'Build digital experiences that work harder.',
    text: 'Create powerful online platforms that connect customers, simplify services and support your business growth.',
    features: ['Custom Web Applications', 'SaaS Development', 'E-commerce Platforms', 'Customer Portals', 'Booking Platforms', 'Web Integrations', 'Cloud-based Solutions'],
    cta: 'Explore Web Platforms',
    service: 'Web App Development',
  },
  {
    id: 'mobile',
    tab: 'Mobile Applications',
    title: 'Your business, always within reach.',
    text: 'Deliver seamless mobile experiences through intuitive applications designed for customers, employees and modern businesses.',
    features: ['Android Applications', 'iOS Applications', 'Cross-platform Development', 'Employee Applications', 'Customer Applications', 'API Integration', 'App Maintenance'],
    cta: 'Explore Mobile Apps',
    service: 'Mobile App Development',
  },
  {
    id: 'site',
    tab: 'Website Design & Development',
    title: 'Make your first impression unforgettable.',
    text: 'Create high-performing websites that combine thoughtful design, intuitive navigation and powerful functionality.',
    features: ['Corporate Websites', 'Landing Pages', 'E-commerce Websites', 'UI/UX Design', 'Website Redesign', 'SEO-ready Development', 'Performance Optimisation'],
    cta: 'Explore Website Design',
    service: 'Website Development',
  },
]

export type ProjectKind = 'dashboard' | 'erp' | 'shop' | 'staff' | 'booking' | 'corporate'

export const projects: { kind: ProjectKind; title: string; category: string; text: string; services: string[] }[] = [
  { kind: 'dashboard', title: 'Business Management Platform', category: 'Operations', text: 'One workspace for sales, stock, people and reporting, so teams stop copying figures between spreadsheets.', services: ['UI/UX Design', 'Web App Development'] },
  { kind: 'erp', title: 'Enterprise ERP System', category: 'Manufacturing', text: 'Production planning, purchasing and inventory connected around a single source of truth.', services: ['ERP/CRM/HRMS Development', 'Automation Tools & Agents'] },
  { kind: 'shop', title: 'E-commerce Experience', category: 'Retail', text: 'A fast storefront with a clear path from discovery to checkout on every screen.', services: ['Website Development', 'Performance Marketing'] },
  { kind: 'staff', title: 'Employee Management Application', category: 'Human Resources', text: 'Attendance, leave, approvals and payslips in every employee’s pocket.', services: ['Mobile App Development', 'ERP/CRM/HRMS Development'] },
  { kind: 'booking', title: 'Customer Booking Platform', category: 'Hospitality', text: 'Self-service scheduling with automatic confirmations and reminders.', services: ['Web App Development', 'UI/UX Design'] },
  { kind: 'corporate', title: 'Corporate Website', category: 'Professional Services', text: 'A confident company presence built to explain the business and generate enquiries.', services: ['Website Development', 'Graphic Design & Packaging'] },
]

export const steps = [
  { n: '01', title: 'Discover', text: 'We understand your business, challenges, goals and opportunities before defining the right solution.' },
  { n: '02', title: 'Design & Build', text: 'We transform the strategy into thoughtful experiences and engineer the solution with quality, performance and scalability in mind.' },
  { n: '03', title: 'Launch & Grow', text: 'We deploy, support and continuously improve your solution as your business evolves.' },
]

export const industries = [
  { id: 'health', title: 'Healthcare', text: 'Connected healthcare platforms, patient management systems and digital service experiences.' },
  { id: 'retail', title: 'Retail & E-commerce', text: 'Modern commerce experiences, inventory systems and connected customer journeys.' },
  { id: 'factory', title: 'Manufacturing', text: 'Operational systems, production workflows and intelligent business management.' },
  { id: 'education', title: 'Education', text: 'Digital learning platforms, student management and connected education systems.' },
  { id: 'hotel', title: 'Hospitality', text: 'Booking platforms, guest experiences and operational automation.' },
  { id: 'services', title: 'Professional Services', text: 'Client portals, workflow automation and business management solutions.' },
]

export const engagement = [
  { title: 'Online or on-site visit', text: 'We start by learning how your team works today and what slows it down.' },
  { title: 'Live demos as we build', text: 'You see working screens at each stage and steer before it is finished.' },
  { title: 'Cloud deployment', text: 'Your system runs on secure cloud hosting, reachable from anywhere.' },
  { title: 'Training & support', text: 'We train your team and stay on for improvements and maintenance.' },
]

export const faqs = [
  { q: 'What services does your agency offer?', a: 'UI/UX design, website, web app and mobile app development, digital media and performance marketing, graphic design and packaging, ERP/CRM/HRMS development, and automation tools and agents.' },
  { q: 'How do you approach a new project?', a: 'We begin with discovery: your goals, users and current workflow. We then agree the scope, design the experience, build in reviewable stages and launch with support.' },
  { q: 'Can you develop fully customised software?', a: 'Yes. We build around your processes rather than asking your team to adapt to a generic package.' },
  { q: 'Do you work with startups and established businesses?', a: 'Both. Startups usually need a focused first release; established organisations often need integration and modernisation.' },
  { q: 'How long does a typical project take?', a: 'It depends on scope. A focused website can take a few weeks, while business systems usually run over several months. We give a timeline after discovery.' },
  { q: 'Can you integrate with our existing systems?', a: 'In most cases, yes, through APIs, data imports or middleware. We check what your current tools support during discovery.' },
  { q: 'Do you provide ongoing support and maintenance?', a: 'Yes. We offer maintenance, monitoring and continuous improvement after launch.' },
  { q: 'How can we get started?', a: 'Use the “Let’s Talk” button and tell us what you are building or trying to solve. We will reply to arrange a first conversation.' },
]
