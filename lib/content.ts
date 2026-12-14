export const profile = {
  name: 'Madhu Sudhan',
  initials: 'MS',
  title: 'Software Engineer',
  headline: 'Full-stack developer.',
  location: 'Hyderabad, India',
  email: 'daggulamadhu63@gmail.com',
  phone: '+91 63097 92221',
  github: 'https://github.com/madhusudhan123-star',
  linkedin: 'https://www.linkedin.com/in/madhu-sudhan-232089220/',
  resume: '/madhu-sudhan-resume.pdf',
  summary: 'I build web applications and business software, from the interfaces people use to the backend logic that makes them work. Nearly three years of hands-on experience across client projects and independent product development.',
  stats: [
    { value: '40+', label: 'Projects delivered' },
    { value: '~3', label: 'Years of experience' },
    { value: '03', label: 'Client markets: IN / UK / CA' },
  ],
};

export const skills = [
  { title: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'] },
  { title: 'Frontend', items: ['React.js', 'Next.js', 'Tailwind CSS', 'Responsive UI', 'State management'] },
  { title: 'Backend & APIs', items: ['Node.js', 'Express.js', 'Hapi.js', 'API integration', 'Authentication', 'RBAC'] },
  { title: 'Data & architecture', items: ['PostgreSQL', 'Redis', 'Microservices', 'Component architecture', 'Business logic'] },
  { title: 'Delivery & tooling', items: ['Git', 'GitHub', 'CI/CD', 'Vercel', 'Debugging', 'Workflow automation'] },
  { title: 'UI/UX & performance', items: ['Figma', 'Visual hierarchy', 'Typography', 'Colour theory', 'Render optimization', 'Page-load optimization'] },
];

export type Category = 'Healthcare' | 'Commerce' | 'Business' | 'Creative' | 'Applications';
export type Project = { id: string; name: string; url: string; category: Category; description: string; kind: 'Website' | 'Application' | 'Backend contribution'; source?: string; };
const site = (id: string, name: string, url: string, category: Category, description: string): Project => ({ id, name, url, category, description, kind: 'Website' });
const app = (id: string, name: string, url: string, description: string, source?: string): Project => ({ id, name, url, category: 'Applications', description, kind: 'Application', source });

// All 37 URLs from the latest portfolio brief, plus three previously supplied projects.
// Descriptions identify project types; they do not assert unconfirmed per-project stacks or results.
export const projects: Project[] = [
  site('fillers', 'Fillers Skin', 'https://fillers.skin', 'Healthcare', 'Medical aesthetics website'),
  site('prp', 'PRP Skin', 'https://prp.skin', 'Healthcare', 'PRP treatment website'),
  site('botoxuk', 'Botox UK', 'https://botoxuk.com', 'Healthcare', 'Medical aesthetics website'),
  site('aptosuk', 'Aptos UK', 'https://aptosuk.com', 'Healthcare', 'Aesthetic treatment website'),
  site('threadlift', 'Thread Lift UK', 'http://threadlift.uk', 'Healthcare', 'Aesthetic treatment website'),
  site('buttocklift', 'Buttock Lift UK', 'https://buttocklift.uk', 'Healthcare', 'Aesthetic treatment website'),
  site('kpetz', 'K Petz', 'https://www.kpetz.com', 'Commerce', 'Pet care and retail website'),
  site('ssl', 'SSL Sarees', 'https://www.sslsarees.com', 'Commerce', 'Fashion and saree website'),
  site('meditron', 'Meditron CDC', 'https://meditroncdc.com', 'Healthcare', 'Child development centre website'),
  site('furniture', 'Furniture', 'https://furniture-silk-eight.vercel.app', 'Commerce', 'Furniture web experience'),
  site('armusic', 'AR Music', 'https://www.armusic.art', 'Creative', 'Music and creative website'),
  site('arthrosamid', 'Arthrosamid', 'https://ramsarthrosamid.vercel.app', 'Healthcare', 'Joint-care web project'),
  site('kensley', 'Kensley Aesthetics', 'http://kensleyaesthetics.com', 'Healthcare', 'Medical aesthetics clinic website'),
  site('creators', 'Creators Touch Global', 'https://creatorstouchglobal.com', 'Business', 'Digital agency website'),
  site('mcrcms', 'MCRCMS', 'https://mcrcms.coop', 'Business', 'Cooperative website'),
  site('maharashtra', 'Maharashtra Agro', 'https://maharashtraagro.vercel.app', 'Business', 'Agriculture-related website'),
  site('teamworks-digital', 'Teamworks Digital', 'https://teamworksdigital.vercel.app', 'Business', 'Digital services website'),
  site('astroveda', 'Sri Astroveda', 'https://sriastroveda.com', 'Business', 'Astrology services website'),
  site('promptopia', 'Promptopia', 'https://next-prompt-ashen.vercel.app', 'Applications', 'Prompt discovery and sharing project'),
  site('drjoints', 'Dr Joints', 'https://drjoints.in', 'Healthcare', 'Joint-health website'),
  site('sampoorna', 'Sampoorna Arogya', 'https://sampoornarogya.com', 'Healthcare', 'Health and wellness website'),
  site('glow', 'Glow Glaze Commerce', 'https://glowglazecommerce.vercel.app', 'Commerce', 'Commerce web project'),
  site('alcofree', 'Dr Alcofree', 'https://www.dralcofree.com', 'Healthcare', 'Health-related website'),
  site('surya', 'Surya Media', 'https://suryamedia.co.in', 'Creative', 'Media website'),
  site('rice', 'Rice Cooker', 'https://rice-cooker-kappa.vercel.app', 'Commerce', 'Product landing page'),
  site('mother', 'Mother Noni', 'https://mother-nu.vercel.app', 'Commerce', 'Herbal wellness product website'),
  site('lakshmi', 'Lakshmi Nilayam', 'https://lakshminilayam.com', 'Business', 'Business website'),
  site('teamworks-b594', 'Teamworks Digital — B594', 'https://teamworksdigital-b594.vercel.app', 'Business', 'Additional website deployment'),
  site('rgpack', 'RG Pack', 'https://rgpack.vercel.app', 'Business', 'Packaging-related website'),
  site('teamworks-hazel', 'Teamwork — Hazel', 'https://teamwork-hazel.vercel.app', 'Business', 'Additional website deployment'),
  site('lakshmi-landing', 'Lakshmi Landing Page', 'https://lakshminewlandingpage.vercel.app', 'Business', 'Additional landing page deployment'),
  site('projector', 'Projector', 'https://projector-opal.vercel.app', 'Commerce', 'Product landing page'),
  site('vlog', 'Vlog Camera', 'https://vlog-camera.vercel.app', 'Commerce', 'Product landing page'),
  app('schedule', 'Schedule', 'https://schedule-liard-kappa.vercel.app', 'Workforce planning and productivity', 'https://github.com/madhusudhan123-star/Schedule'),
  app('team-chat', 'Team Chat', 'https://web-three-tau-87.vercel.app', 'Internal team communication application'),
  app('sindhooram', 'Sindhooram', 'https://sindhooram.vercel.app', 'Application project'),
  app('upgrade', 'Upgrade English', 'https://upgrade-english.vercel.app', 'English-speaking practice application'),
  site('physio', 'Physio Chandra', 'https://physiochandra.com/', 'Healthcare', 'Canadian physiotherapy website'),
  { id: 'zyppys', name: 'Zyppys', url: 'https://zyppys.com', category: 'Business', kind: 'Backend contribution', description: 'Luxury vehicle rental and event transportation module' },
  { id: 'unitee', name: 'Unitee', url: 'https://unitee.in', category: 'Applications', kind: 'Backend contribution', description: 'Wallet and transaction feature integration' },
];

export const categories: Array<'All' | Category> = ['All', 'Healthcare', 'Commerce', 'Business', 'Creative', 'Applications'];

export type CaseStudy = { id: string; title: string; context: string; lead: string; role: string; scope: string; result: string; tags: string[]; details: { label: string; text: string }[]; diagram: 'schedule' | 'flow' | 'chat' | 'web' | 'wallet' | 'automation'; projectIds: string[]; };
export const caseStudies: CaseStudy[] = [
  { id: 'workforce', title: 'Schedule — workforce management', context: 'Independent product / Full-stack application', lead: 'A single workspace for team planning, goals, calendars and employee productivity, with role-specific access for different levels of an organisation.', role: 'Independent developer', scope: 'Product design, role permissions, dashboards and workflows', result: '3 distinct user roles', tags: ['RBAC', 'Dashboards', 'Reporting', 'Full-stack'], diagram: 'schedule', projectIds: ['schedule'], details: [
    { label: 'Problem', text: 'Teams need a shared place to organise work while keeping access to organisation-level information appropriate to each role.' },
    { label: 'Implementation', text: 'Designed Founder, Manager and Employee dashboards with role-based permissions. Built personal planners, team calendars, goals, meeting RSVPs, invitations and organisation administration.' },
    { label: 'Delivery', text: 'Implemented reporting, PDF exports and organisational data exports, alongside dedicated management views.' },
  ] },
  { id: 'mobility', title: 'Zyppys — luxury mobility module', context: 'Twilight IT Professionals / Backend engineering', lead: 'Contributed to the backend of a premium vehicle rental module for weddings and events, helping translate the business model into application workflows and data flow.', role: 'Software Engineer / Backend contributor', scope: 'Business requirements, data flow and backend logic', result: 'Business model to backend', tags: ['Node.js', 'Business logic', 'Data flow', 'APIs'], diagram: 'flow', projectIds: ['zyppys'], details: [
    { label: 'Business requirements', text: 'Worked on understanding the premium rental business model and how its requirements should be represented in software.' },
    { label: 'Data flow', text: 'Contributed to planning how application data moves through the backend and how business requirements translate into functional workflows.' },
    { label: 'Implementation', text: 'Worked on backend business logic, API integration and data handling as part of the engineering team. The diagram illustrates the conceptual flow, not proprietary system architecture.' },
  ] },
  { id: 'communication', title: 'Team Chat — internal communication', context: 'Creators Touch Global / Internal application', lead: 'Developed an internal chat application to help teams communicate within their own working environment, alongside other internal business software.', role: 'Software developer', scope: 'Internal communication and application development', result: 'Internal business tool', tags: ['Application development', 'Team workflows', 'UI'], diagram: 'chat', projectIds: ['team-chat'], details: [
    { label: 'Problem', text: 'Create an internal channel for team communication as part of a wider set of company tools.' },
    { label: 'Contribution', text: 'Developed the chat application and contributed to internal applications intended to improve team workflows.' },
    { label: 'Scope', text: 'The public demo link is provided. Private conversations, credentials and internal infrastructure are not disclosed.' },
  ] },
  { id: 'web-delivery', title: 'International client web platforms', context: 'Creators Touch Global / Client delivery', lead: 'Delivered 15 website projects across healthcare, medical aesthetics, commerce and other industries for clients in India, the United Kingdom and Canada.', role: 'Senior Software Engineer', scope: 'Requirements, frontend, APIs, performance and deployment', result: '15 website projects', tags: ['React', 'Next.js', 'Responsive UI', 'Performance'], diagram: 'web', projectIds: ['kensley', 'physio', 'meditron', 'kpetz', 'ssl'], details: [
    { label: 'Client delivery', text: 'Collaborated across teams from requirement analysis through production deployment, building reusable components and integrating backend APIs.' },
    { label: 'Performance', text: 'Worked on identifying frontend bottlenecks, improving rendering efficiency and optimising page loading and responsiveness.' },
    { label: 'Portfolio', text: 'Examples include Kensley Aesthetics (UK), Physio Chandra (Canada), Meditron CDC, K Petz and SSL Sarees. Technologies listed describe the overall engineering skill set, not every individual client site.' },
  ] },
  { id: 'commerce-automation', title: 'E-commerce workflows and web delivery', context: 'Israelites Shopping Network / Front-end development', lead: 'Developed and deployed responsive websites, built email and WhatsApp notification workflows for leads and orders, and integrated campaign tracking.', role: 'Front-end Developer', scope: 'Responsive website development, backend workflows, tracking and debugging', result: '34+ responsive websites', tags: ['Workflow automation', 'Responsive UI', 'API integration', 'Campaign tracking'], diagram: 'automation', projectIds: [], details: [
    { label: 'Business requirements', text: 'The client websites needed to be usable across devices and support commerce-related lead and order processes.' },
    { label: 'Implementation', text: 'Developed responsive websites and built automated email and WhatsApp notifications for leads, orders and customer follow-ups. Integrated campaign tracking and worked on conversion-related technical issues.' },
    { label: 'Delivery', text: 'Delivered 34+ responsive websites and collaborated with marketing and analytics teams on functionality and tracking accuracy. No unverified conversion or speed metrics are claimed.' },
  ] },
  { id: 'wallet', title: 'Unitee — wallet integration', context: 'Unitee / Contract development', lead: 'Designed and implemented a wallet feature supporting balances, transactions and application-level credits, integrating it with backend APIs.', role: 'Contract Software Developer', scope: 'Wallet UI, application state and backend API integration', result: 'Wallet and credit workflow', tags: ['API integration', 'State management', 'Transactions'], diagram: 'wallet', projectIds: ['unitee'], details: [
    { label: 'Feature', text: 'Designed and implemented wallet functionality for user balances, transactions and application credits.' },
    { label: 'Integration', text: 'Connected the feature with backend APIs and worked on accurate transaction handling and application state.' },
    { label: 'Boundary', text: 'This case study describes the implemented feature rather than claiming responsibility for the full platform or payment infrastructure.' },
  ] },
];

export const experience = [
  { title: 'Senior Software Engineer', company: 'Creators Touch Global', dates: 'Jan 2026 — Dec 2026', summary: 'Delivered 15 website projects and developed internal software, including a team chat application. Worked across requirement analysis, frontend performance, backend API integration and production deployment for international clients.', highlights: ['India, UK and Canada', 'Internal business applications', 'End-to-end development'], links: ['creators', 'kensley', 'physio'] },
  { title: 'Software Engineer', company: 'Twilight IT Professionals Pvt. Ltd.', dates: 'Nov 2025 — Dec 2025', summary: 'Worked on Zyppys, contributing to backend business logic, business requirement analysis and data flow planning for premium vehicle rentals for weddings and events. Supported backend integration and feature implementation.', highlights: ['Backend engineering', 'Business model', 'Data flow'], links: ['zyppys'] },
  { title: 'Front-end Developer', company: 'Israelites Shopping Network Pvt. Ltd.', dates: 'Nov 2024 — Nov 2025', summary: 'Developed and deployed 34+ responsive websites. Built email and WhatsApp automation for leads and orders, integrated campaign tracking and resolved conversion-related technical issues.', highlights: ['34+ websites', 'Workflow automation', 'Conversion tracking'], links: [] },
  { title: 'Software Developer (Contract)', company: 'Unitee', dates: 'Sep 2024 — Nov 2024', summary: 'Designed and integrated a wallet feature supporting user balances, transactions and application-level credits, with backend APIs and application state management.', highlights: ['Wallet feature', 'API integration'], links: ['unitee'] },
  { title: 'Independent Software Development', company: 'Independent', dates: 'Jan 2024 — Sep 2024', summary: 'Independently developed responsive web applications and client-focused software solutions.', highlights: ['Independent development', 'Client solutions'], links: [] },
];
