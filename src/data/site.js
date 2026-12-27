// All of the site's content lives here. Edit this file to update the portfolio and the CV popup.

const shots = import.meta.glob('../assets/shots/*.webp', { eager: true, import: 'default' });
const logos = import.meta.glob('../assets/logos/*.webp', { eager: true, import: 'default' });
export const shot = (id) => shots[`../assets/shots/${id}.webp`];
export const logo = (id) => logos[`../assets/logos/${id}.webp`];

export const profile = {
  name: 'Mijash Sunar',
  email: 'mijashsunar1@gmail.com',
  phone: '+977 982 611 5361',
  phoneHref: 'tel:+9779826115361',
  linkedin: 'https://www.linkedin.com/in/mijash-sunar-566642362/',
  github: 'https://github.com/mijashsunar10',
};

export const stack = ['Next.js', 'React', 'Node.js', 'TypeScript', 'Laravel', 'C#', 'PostgreSQL'];

export const stats = [
  { label: 'Websites launched', to: 20, suffix: '+' },
  { label: 'POS and shop integrations', to: 8, suffix: '+' },
  { label: 'Insurance staff trained in AI', to: 30, suffix: '' },
  { label: 'Current role', value: 'Tech Lead at MoreTech Global, remote' },
  { label: 'Open to', value: 'Engineering roles, full-stack projects and AI training' },
];

// Shown first on the Work page.
const featured = [
  {
    id: 'splitgrid',
    category: 'Platforms',
    name: 'Splitgrid',
    context: 'Fintech platform, Sweden. Tech Lead at MoreTech Global',
    desc: 'I lead imports, exports and 8+ POS integrations for a platform that splits sales revenue between shops and suppliers.',
    stack: ['Shopify', 'Zettle', 'Sitoo', 'Fortnox'],
    url: 'https://splitgrid.com/en/home/',
  },
  {
    id: 'topx',
    category: 'Platforms',
    name: 'TOPX Nepal',
    context: 'E-commerce platform. Freelance with Melamchi Tech Hub',
    desc: 'A complete online store for game top-ups and gift cards, with online payments and automatic delivery.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'PWA'],
    url: 'https://topxnepal.com',
  },
  {
    id: 'fetcher',
    category: 'Platforms',
    name: 'Splitgrid Inventory Fetcher',
    context: 'C# service. MoreTech Global',
    desc: 'Syncs shop stock and matches each item to its supplier agreement.',
    stack: ['C#', '.NET', 'PostgreSQL'],
  },
];

// Shown last on the Work page.
const otherProjects = [
  {
    id: 'story',
    category: 'Platforms',
    name: 'Collaborative story writing',
    context: 'Freelance project, Laravel',
    desc: 'People write a story together in real time, with chat, games and eSewa payments.',
  },
  {
    id: 'mental',
    category: 'Platforms',
    name: 'Mental health and rehab platform',
    context: 'Final-year university project',
    desc: 'Online therapy with video sessions, chat, payments and an AI chatbot.',
  },
  {
    id: 'training',
    category: 'Training',
    name: 'AI tools training',
    context: 'Citizen Life Insurance and NAAV school',
    desc: 'A 15-day course for around 30 insurance staff, including the MD, and sessions for NAAV students.',
  },
];

// Client websites. Leave `url` out if a site is offline: the card stays, without a link.
const sites = [
  { id: 'fewacity', name: 'Fewa City Hospital', category: 'Healthcare', url: 'https://fch.com.np', desc: 'Hospital website with departments, doctors, services and appointment requests.' },
  { id: 'dawn', name: 'Dawn in Nepal Adventures', category: 'Business', url: 'https://nepalesetrekking.com', desc: 'Trekking and tour company site with trip search, booking and content the owner can edit.' },
  { id: 'pabson', name: 'PABSON Kaski', category: 'Education', url: 'https://pabsonkaski.org.np/', desc: 'Private schools’ association site with its committee, school profiles and events.' },
  { id: 'lakecity', name: 'Lakecity Rental', category: 'Business', url: 'https://lakecityrental.com.np/', desc: 'Bike and scooter rental site showing the fleet and prices.' },
  { id: 'nitiacademy', name: 'Niti Academy', category: 'Education', url: 'https://nitiacademy.edu.np', desc: 'IT training institute site with courses, blog and student registration.' },
  { id: 'raghunath', name: 'Raghunath Wagle', category: 'Personal', url: 'https://www.raghunathwagle.com.np/', desc: 'Personal site for a talk show host and trainer, with services and appointment booking.' },
  { id: 'kantipur', name: 'Kantipur Academy', category: 'Education', url: 'https://kantipuracademypokhara.edu.np/', desc: 'Science and technology school site with programs, teachers, blog and admissions.' },
  { id: 'monika', name: 'Monika Tyre Suppliers', category: 'Business', url: 'https://monikasuppliers.com.np/', desc: 'Tyre shop site with products, brands, services and quote requests.' },
  { id: 'bba', name: 'Blooming Buds Academy', category: 'Education', url: 'https://bba.edu.np/', desc: 'Preschool site with curriculum, essentials and a parents’ corner.' },
  { id: 'nitipress', name: 'Niti Press', category: 'Business', url: 'https://nitipress.com/', desc: 'Nepali online news portal covering local, national and world news.' },
  { id: 'rainbow', name: 'Rainbow Academic Homes', category: 'Education', url: 'https://rainbowacademic.edu.np/', desc: 'Secondary school site with services, bulletins, blog and admissions.' },
  { id: 'sadabahar', name: 'Sadabahar UPVC', category: 'Business', url: 'https://www.sadabaharupvc.com/', desc: 'UPVC window and door manufacturer site with projects, gallery and quotes.' },
  { id: 'nationalcreation', name: 'National Creation Academy', category: 'Education', url: 'https://nationalcreationacademy.edu.np/', desc: 'School site with news and events, programs, team and admissions.' },
  { id: 'jyotikunj', name: 'Jyotikunj Secondary School', category: 'Education', url: 'https://jyotikunjschool.edu.np/', desc: 'School site with programs, facilities, student batches and admissions.' },
  { id: 'gama', name: 'GAMA Pokhara', category: 'Business', url: 'https://gamapokhara.org.np/', desc: 'Nepali-language site for the Gandaki auto mechanics’ association.' },
  { id: 'baseline', name: 'Baseline Academy', category: 'Education', url: 'https://baselineacademyschool.edu.np/', desc: 'School site with programs, facilities, teachers and admissions.' },
  { id: 'balkalyan', name: 'Balkalyan High School', category: 'Education', url: 'https://balkalyanhighschool.edu.np/', desc: 'Boarding school site with programs, teachers, updates and admissions.' },
  { id: 'dhungesanghu', name: 'Dhungesanghu School', category: 'Education', url: 'https://dhungesanghuschool.edu.np/', desc: 'Boarding school site with programs, bulletins, login and admissions.' },
  { id: 'bhasker', name: 'Bhasker Memorial School', category: 'Education', url: 'https://bhasker.edu.np/', desc: 'School site with programs, facilities, login and admissions.' },
  { id: 'manakamana', name: 'Manakamana Chhatrabas', category: 'Education', url: 'https://manakamanachhatrabas.edu.np/', desc: 'Student hostel site with facilities, SEE and Class 12 preparation, and enrollment.' },
  { id: 'baburam', name: 'Babu Ram Baral', category: 'Personal', url: 'https://baburambaral.com.np/', desc: 'Personal site for the principal of Rainbow Academic Homes.' },
  { id: 'noble', name: 'Noble Hospital', category: 'Healthcare', desc: 'Website for Noble Children & Women Hospital and Trauma Centre.' },
  { id: 'bakery', name: 'School of Bakery and Pastry', category: 'Education', desc: 'Training school site with admin controls and email integration.' },
];

// The order of the Work page.
export const projects = [...featured, ...sites, ...otherProjects];

// The Work page: 8 cards per scroll, in this order. What has no website picture comes last.
const inCategory = (...names) => projects.filter((p) => names.includes(p.category));
const main = projects.filter((p) => ['splitgrid', 'topx'].includes(p.id));
const ordered = [...main, ...inCategory('Business'), ...inCategory('Education'), ...inCategory('Healthcare', 'Personal').filter((p) => shot(p.id))];
const workOrder = [...ordered, ...projects.filter((p) => !ordered.includes(p))];
export const workPages = [
  'Platforms and business websites',
  'Schools and academies',
  'Schools, healthcare and personal',
  'More projects and training',
].map((title, i) => ({ title, list: workOrder.slice(i * 8, i * 8 + 8) }));

export const experience = [
  {
    role: 'Software Engineer / Tech Lead',
    company: 'MoreTech Global',
    place: 'Remote',
    date: '11/2025 – Present',
    points: [
      'Lead the import/export systems for Splitgrid, a live Sweden-based fintech platform, owning integrations across 8+ POS and e-commerce platforms (Shopify, Zettle, Sitoo, Fortnox) and building new ones from scratch.',
      'Redesigned the legacy inventory import into a transaction-safe pipeline with template-based mapping, preview before commit and per-row error reporting.',
      'Developed inventory fetcher work in C# / .NET and PostgreSQL, syncing retailer stock from POS systems and matching items to supplier agreements.',
      'Fixed settlement calculation bugs in the ZTL/Zignsec export module, resolving reconciliation errors on live retailer and supplier payments.',
      'Built invoicing and voucher-export logic on Fortnox, and maintain export tooling for CSV, XLSX, PDF and SIE.',
    ],
  },
  {
    role: 'Full Stack Web Developer / Senior Instructor',
    company: 'Niti Academy',
    place: 'Pokhara, on-site',
    date: '03/2025 – Present',
    points: [
      'Designed, built and deployed 20+ live websites for healthcare, education and business clients, from requirements to launch.',
      'Taught a 15-day AI tools course to around 30 Citizen Life Insurance employees across Gandaki Province, including the MD and branch managers.',
      'Ran AI tools sessions for students of Nepal Adarsha Awasiya Vidyalaya (NAAV), Lekhnath.',
      'Teach web development, digital marketing and basic SEO through hands-on classes.',
    ],
  },
  {
    role: 'Full Stack Web Developer',
    company: 'Melamchi Tech Hub',
    place: 'Kathmandu, remote',
    date: 'Freelance',
    points: [
      'Built TOPX Nepal (topxnepal.com), a full e-commerce platform for game top-ups, gift cards and digital subscriptions, with Next.js, React, TypeScript and PostgreSQL.',
      'Automated order delivery, pricing and stock updates with online payments, the G2Bulk supplier API, webhooks and scheduled jobs.',
      'Built the admin panel with role-based access and email login verification.',
    ],
  },
  {
    role: 'Full Stack Web Developer',
    company: 'Self-employed',
    place: 'Pokhara',
    date: '03/2024 – 03/2025',
    points: [
      'Built a tourism website for Dawn in Nepal Adventures with booking and admin-managed content.',
      'Built the School of Bakery and Pastry website with admin controls and email integration.',
      'Developed a mental health and rehab platform with video therapy, chat, payments and an AI chatbot for my final-year defence.',
      'Developed a Laravel platform for writing stories together in real time, with chat, games and eSewa payments.',
    ],
  },
];

export const skills = [
  { name: 'Frontend', items: ['Next.js', 'React.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Alpine JS', 'Bootstrap', 'HTML / CSS'] },
  { name: 'Backend', items: ['Node.js', 'Express.js', 'C# / .NET', 'PHP', 'Laravel', 'Livewire', 'REST API', 'WordPress'] },
  { name: 'Databases and storage', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Cloudinary'] },
  { name: 'Tools and deployment', items: ['Git / GitHub', 'Docker', 'CI / CD', 'cPanel', 'FileZilla', 'Postman'] },
  { name: 'Fintech and integrations', items: ['Shopify', 'Zettle', 'Sitoo', 'Fortnox', 'Settlements', 'CSV / XLSX / SIE exports'] },
  { name: 'Teaching and other', items: ['AI tools training', 'Mentoring', 'Digital marketing', 'Basic SEO', 'Canva'] },
];

export const education = [
  { title: 'BSc Computer Science and Information Technology (BSc CSIT)', org: 'Soch College of IT', date: '2021 – 2026' },
  { title: '+2 Science', org: 'Chhorepatan Secondary School', date: '2019 – 2021' },
  { title: 'SEE', org: 'Balodaya Secondary School', date: '2018' },
];

export const awards = [
  { title: 'Best Employee Award', org: 'Niti Academy, 2025–2026', desc: 'For my work in both web development and teaching.' },
  { title: 'Best Intern Award', org: 'XDEZO Technologies, 2023', desc: 'During a 3-month internship.' },
  { title: '2nd place, Code Camp', org: 'Coding competition', desc: '' },
];
