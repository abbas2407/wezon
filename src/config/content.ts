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

/** One gallery card per service we offer: the four showcases, then the rest of `allServices`. */
export const serviceCards: { id: string; tab?: string; title: string; text: string; features?: string[]; cta: string; service: string }[] = [
  ...showcases,
  { id: 'uiux', title: 'UI/UX Design', text: 'Interfaces that feel right — grounded in product logic and technical constraints. User journeys, prototypes and visual systems.', cta: 'Explore UI/UX Design', service: 'UI/UX Design' },
  { id: 'media', title: 'Digital Media Marketing', text: 'Content and campaigns across social and digital channels that keep your brand visible and bring people back.', cta: 'Explore Digital Media', service: 'Digital Media Marketing' },
  { id: 'performance', title: 'Performance Marketing', text: 'Performance marketing, acquisition funnels, SEO infrastructure, CRO and analytics. Results that compound.', cta: 'Explore Performance Marketing', service: 'Performance Marketing' },
  { id: 'graphic', title: 'Graphic Design & Packaging', text: 'Brand graphics, marketing collateral and packaging that look consistent on screen and on the shelf.', cta: 'Explore Graphic Design', service: 'Graphic Design & Packaging' },
  { id: 'automation', title: 'Automation Tools & Agents', text: 'API systems, automation layers, workflow orchestration, data pipelines and intelligent integrations across your stack.', cta: 'Explore Automation', service: 'Automation Tools & Agents' },
]

/** Delivered projects. Video and poster are public/work/<slug>.mp4 and .webp (16:9). */
export const projects = [
  {
    slug: "fave",
    title: "Fave – Shopify E-commerce Website",
    category: "E-commerce",
    url: "https://fave.biz/",
    services: ["Website Development","UI/UX Design","Shopify Store"],
    text: "A complete Shopify store, from layout design to launch, with conversion-focused, responsive shopping and simple store management.",
    about: "Designed and developed a complete Shopify e-commerce website, from layout design to full implementation. Built a conversion-focused, responsive shopping experience with product listings, collections, product image setup, and streamlined store management.",
    contributions: [
      "UI/UX design and complete website development",
      "Shopify store setup and product management",
      "Product listings and collection structuring",
      "WhatsApp integration and custom forms",
      "Get a Quote functionality",
      "Multilingual support for global audiences",
      "Responsive design across all devices",
      "Conversion-focused layouts and shopping experience",
    ],
  },
  {
    slug: "mhr-realty",
    title: "MHR Realty – Real Estate Website",
    category: "Real Estate",
    url: "https://www.mhrrealty.in/",
    services: ["Website Development","UI/UX Design","Brand Identity"],
    text: "Brand identity and an animated, responsive website that showcases projects, builds trust and generates qualified leads.",
    about: "Developed a premium digital presence for MHR Realty, combining brand identity and website design to establish a professional real estate brand. Planned and designed an animated, responsive website experience focused on showcasing projects, building trust, and generating qualified leads.",
    contributions: [
      "Brand identity and visual branding",
      "Website UI/UX design and layout planning",
      "Responsive website design",
      "Animated layouts and interactive elements",
      "Lead-generation landing page design",
      "Custom forms integration",
      "Conversion-focused user journeys",
      "Strategic CTA placement for lead generation",
    ],
  },
  {
    slug: "coronet-foods",
    title: "Coronet Foods – Corporate Website & Digital Branding",
    category: "Food Brand",
    url: "https://coronetfoods.in/",
    services: ["Website Development","Digital Branding","SEO"],
    text: "Brand identity, website development and online visibility, with integrated enquiry features and SEO foundations.",
    about: "Built a professional digital presence for Coronet Foods, focusing on brand identity, website development, and online visibility. Designed, developed, and deployed the website with integrated communication features and SEO foundations to strengthen the brand’s digital reach.",
    contributions: [
      "Brand identity and digital branding",
      "Website UI/UX design",
      "Complete website development",
      "Website deployment and launch",
      "Search Engine Optimization (SEO)",
      "WhatsApp integration for direct enquiries",
      "Responsive design across devices",
    ],
  },
  {
    slug: "cyberlink-hrms",
    title: "Cyberlink HRMS – Complete HR Management Platform",
    category: "Human Resources",
    url: "https://hrms.cyberlink.co.in/",
    services: ["ERP/CRM/HRMS Development","Web App Development","UI/UX Design"],
    text: "A complete HRMS web application, built from concept to deployment, that simplifies HR operations and automates workflows.",
    about: "Designed and developed a complete HRMS web application from concept to deployment, covering the entire product lifecycle. Built a comprehensive workforce management platform with a focus on simplifying HR operations, automating workflows, and improving employee and organizational management.",
    contributions: [
      "Complete product conceptualization and planning",
      "End-to-end UI/UX design",
      "Branding and visual identity",
      "Website and web application development",
      "Dashboard and admin panel design",
      "HR module planning and implementation",
      "Employee management workflows",
      "Feature development and integrations",
      "Database and application structure",
      "Responsive interface development",
      "Testing, optimization, and deployment",
      "Complete project execution from start to finish",
    ],
  },
  {
    slug: "search-interiors",
    title: "Search Interiors – Interior Designer Discovery Platform",
    category: "Interior Design",
    url: "https://searchinteriors.com/",
    services: ["Web App Development","UI/UX Design","Platform Branding"],
    text: "A platform that helps users discover and connect with interior designers, a unique concept in India’s interior design space.",
    about: "Designed and developed a platform to help users discover and connect with interior designers, creating a streamlined experience for exploring interior design services. Positioned as a unique concept in India’s interior design discovery space.",
    contributions: [
      "UI/UX design and platform development",
      "Interior designer discovery experience",
      "User-friendly search and browsing interface",
      "Designer listing and profile layouts",
      "Responsive design across devices",
      "Platform branding and visual identity",
      "User-focused navigation and experience",
    ],
  },
]

export const steps = [
  { n: '01', title: 'Discover', text: 'We understand your business, challenges, goals and opportunities before defining the right solution.' },
  { n: '02', title: 'Design & Build', text: 'We transform the strategy into thoughtful experiences and engineer the solution with quality, performance and scalability in mind.' },
  { n: '03', title: 'Launch & Grow', text: 'We deploy, support and continuously improve your solution as your business evolves.' },
]

export const industries = [
  { id: 'health', title: 'Healthcare', text: 'Connected healthcare platforms, patient management systems and digital service experiences.', before: 'Paper files and phone-call bookings', after: 'Connected records and online booking' },
  { id: 'retail', title: 'Retail & E-commerce', text: 'Modern commerce experiences, inventory systems and connected customer journeys.', before: 'Stock tracked across spreadsheets', after: 'Orders and inventory in one view' },
  { id: 'factory', title: 'Manufacturing', text: 'Operational systems, production workflows and intelligent business management.', before: 'Job cards and counts kept on paper', after: 'Production status on one dashboard' },
  { id: 'education', title: 'Education', text: 'Digital learning platforms, student management and connected education systems.', before: 'Student records in scattered files', after: 'One platform for students and staff' },
  { id: 'hotel', title: 'Hospitality', text: 'Booking platforms, guest experiences and operational automation.', before: 'Bookings handled by phone and chat', after: 'Reservations and requests in one place' },
  { id: 'services', title: 'Professional Services', text: 'Client portals, workflow automation and business management solutions.', before: 'Client work tracked in group chats', after: 'A client portal with clear workflow' },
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
