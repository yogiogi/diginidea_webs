export const siteEn = {
  name: 'DiginIdea Solutions',
  url: 'https://diginidea.com',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '',
  whatsapp: '6285737542272',
  location: 'Badung, Bali, Indonesia',
  description: 'Custom cashier apps, booking systems, and websites for businesses in Bali. Get an initial consultation on WhatsApp, approve the design before development, and receive bug-fix support.',
};
export const wa = (text: string) =>
  `https://wa.me/${siteEn.whatsapp}?text=${encodeURIComponent(text)}`;

export const servicesEn = [
  ['Android & iPhone apps', 'Let your customers or team place orders, record activity, and track progress from their phones.'],
  ['Online business management systems', 'Keep inventory, orders, and customer data in one place, accessible from a browser.'],
  ['System integrations', 'Connect the apps you already use and avoid entering the same data twice.'],
  ['Automated reports', 'Get clear sales and operations summaries without manual data entry.'],
  ['Maintenance & support', 'Get help with fixes and feature improvements after launch.'],
  ['Data security', 'Protect your business and customer data with access controls and encryption.'],
];

export const problemsEn = [
  ['Still tracking inventory on paper?', 'Discrepancies show up at month-end, and it is hard to find the cause.', 'Inventory updates automatically with every sale.', 'jasa-aplikasi-kasir'],
  ['Still managing bookings one chat at a time?', 'Schedules can overlap while prospective customers wait for a reply.', 'Guests can check availability and book on their own.', 'jasa-website-hotel'],
  ['Reports take too long to prepare?', 'Information is scattered across receipts, spreadsheets, and WhatsApp.', 'Daily reports are organized automatically in a dashboard.', 'jasa-sistem-informasi'],
];

export const industriesEn = [
  ['Shops & retailers', 'jasa-aplikasi-kasir'], ['Cafes & restaurants', 'jasa-aplikasi-kasir'],
  ['Villas & hotels', 'jasa-website-hotel'], ['Tours & services', 'jasa-website-hotel'],
  ['Clinics', 'jasa-sistem-informasi'], ['Logistics', 'jasa-sistem-informasi'],
  ['Cooperatives & institutions', 'jasa-sistem-informasi'], ['Startups', 'jasa-aplikasi-mobile-bali'],
];

export const reasonsEn = [
  ['Business language, not technical jargon', 'Tell us how your business works. We will translate that into practical features.'],
  ['See the design first', 'Approve the proposed design before development begins.'],
  ['Weekly progress updates', 'Stay informed about what has been completed and what is next.'],
  ['Support after launch', 'Get bug-fix support, with optional ongoing maintenance.'],
];

export const stepsEn = [
  ['Tell us what you need', 'We discuss your business challenges and identify the features that matter.'],
  ['Review the design, then build', 'Approve the proposed screens, then receive weekly progress updates.'],
  ['Launch and ongoing support', 'We publish your application and provide bug-fix support with optional maintenance.'],
];

export const stackEn = ['Flutter', 'Dart', 'React.js', 'Next.js', 'ASP.NET Core', 'NestJS', 'Node.js', 'PostgreSQL', 'SQL Server', 'Firebase', 'Azure DevOps', 'Docker', 'REST API', 'Supabase', 'IIS / VPS'];

type Plan = { name: string; for: string; price: number; custom?: boolean; duration: string; example: string; featured?: boolean; yes: string[] };
export const pricingEn: { key: 'website' | 'aplikasi'; label: string; intro: string; plans: Plan[] }[] = [
  { key: 'website', label: 'Websites', intro: 'Help customers find your business, understand your services, and place orders.',
    plans: [
      { name: 'Business Website', for: 'Service businesses, shops, cafes, and villas', price: 0, duration: '',
        example: 'Example: business profile, services, location, and WhatsApp button',
        yes: ['Business, services, and contact pages', 'WhatsApp button', 'Mobile-friendly layout', 'Search-engine ready'] },
      { name: 'Website + Booking', for: 'Villas, hotels, tours, and appointment-based services', price: 0, duration: '', featured: true,
        example: 'Example: guests check availability and book a room themselves',
        yes: ['Everything in the Business Website plan', 'Room or service pages with pricing', 'Booking form or booking system', 'Booking and schedule dashboard'] },
      { name: 'Custom Website', for: 'Requirements beyond the standard plans', price: 0, custom: true, duration: '',
        example: 'Example: member portal, large catalogue, or multiple languages',
        yes: ['Features tailored to your needs', 'Integration with existing systems', 'Admin dashboard'] },
    ] },
  { key: 'aplikasi', label: 'Apps & Systems', intro: 'For day-to-day operations: point of sale, inventory, bookings, field data, and automated reports.',
    plans: [
      { name: 'Starter App', for: 'Start with one core business need', price: 0, duration: '',
        example: 'Example: a simple record-keeping or booking app',
        yes: ['One platform (Android, iPhone, or web)', 'Up to 5 key features, such as POS, inventory, and reports', 'Bug-fix support'] },
      { name: 'Complete App', for: 'Growing businesses', price: 0, duration: '', featured: true,
        example: 'Example: POS + inventory + reports, available on web and mobile',
        yes: ['Android, iPhone, and web', 'Dedicated server and database', 'Admin dashboard', 'Extended bug-fix support'] },
      { name: 'Enterprise System', for: 'Multi-branch businesses, companies, and institutions', price: 0, custom: true, duration: '',
        example: 'Example: an information system for multiple teams or branches',
        yes: ['Modules tailored to your needs', 'Integration with existing systems', 'Priority support', 'Advanced data protection'] },
    ] },
];

export const projectsEn = [
  { title: 'E-Wallet & Merchant Ecosystem', sector: 'Digital finance', type: 'mobile', role: 'Lead Software Engineer / Fullstack',
    desc: 'A digital wallet connected to a merchant network, with an admin dashboard for transactions, account activity, and users.',
    tech: ['Flutter', 'Node.js', 'MySQL', 'React'] },
  { title: 'Truckking: Fleet & Logistics Tracking', sector: 'Logistics', type: 'web', role: 'Backend Engineer / Technical Lead',
    desc: 'Fleet and delivery-route tracking, client and vendor management, and an admin dashboard.',
    tech: ['NestJS', 'PostgreSQL', 'React'] },
  { title: 'Smallholder Data Collection', sector: 'Field research', type: 'mobile', role: 'Android / Fullstack Developer',
    desc: 'Offline-first field collection of socioeconomic data, with automatic syncing when a connection is available.',
    tech: ['Android', 'SQLite', '.NET API', 'MySQL'] },
  { title: 'AgriLog: Offline Farm Journal', sector: 'Agriculture', type: 'mobile', role: 'Android Developer',
    desc: 'A lightweight digital log for field conditions and harvests that works without a network connection.',
    tech: ['Android', 'XML', 'SQLite'] },
  { title: 'Field Operations Dashboard', sector: 'Field operations', type: 'web', role: 'Fullstack / Backend Developer',
    desc: 'Real-time field activity monitoring with charts, multi-variable filters, and role-based access.',
    tech: ['.NET', 'MySQL', 'HTML/CSS/JS'] },
  { title: 'Hospitality Service Booking', sector: 'Bali tourism', type: 'web', role: 'Web Developer',
    desc: 'A business website and booking flow for a local service agency in Bali.',
    tech: ['WordPress'] },
];

export const ndaNoteEn = 'Some projects were built for internal use or enterprise clients. App names, client identities, and sensitive data are withheld under NDA.';

export const faqsEn = [
  ['How much does a website or app cost?', 'The cost depends on the type of project and the number of features. After we discuss your requirements, we will prepare a cost estimate.'],
  ['Is the initial consultation paid?', 'No. The initial consultation is free, and we usually reply within one business day.'],
  ['Do I need technical knowledge?', 'No. Explain how your business works and we will use plain language. You can review the design before development begins.'],
  ['Can you work with small businesses?', 'Yes. Our simpler website and app plans help businesses start with their most-used features and expand over time.'],
  ['How can I track progress?', 'Development is organized into weekly sprints, with regular progress updates.'],
  ['Is there a warranty?', 'Bug-fix support is included; its duration depends on the plan. Ongoing maintenance is optional.'],
  ['Do you work with clients outside Bali?', 'Yes. Consultations and progress updates can be handled online.'],
];

const commonFaqEn = [
  ['How much does it cost?', 'It depends on the features and platforms required. We discuss the cost after mapping the project scope.'],
  ['Do I need technical knowledge?', 'No. Tell us how your business works. We will shape the features and show you the proposed design first.'],
];

export const solutionsEn = [
  { slug: 'jasa-aplikasi-kasir', nav: 'Shops & retailers', title: 'Custom POS App Development',
    desc: 'A point-of-sale and inventory app designed around how your shop, store, or cafe operates.',
    metaDesc: 'Custom POS apps for shops, stores, cafes, and restaurants in Bali. Manage inventory, sales, and daily reports in one place. Tell us what you need.',
    intro: 'Off-the-shelf POS apps often make businesses adapt to the software. We do the opposite: we shape checkout, inventory, and reporting around how your shop works, then make those tasks faster and easier to manage.',
    related: 'biaya-membuat-aplikasi', pricing: 'aplikasi' as const,
    pains: ['Inventory records do not match actual stock', 'Hard to tell which products sell best', 'Daily sales reports take hours to compile'],
    features: ['Point-of-sale transactions', 'Stock in and out tracking', 'Daily sales reports', 'Owner and cashier access roles'],
    faq: [['Can it work without internet?', 'It can be designed offline-first: data is stored on the device and synced when a connection is available. Tell us about this requirement during consultation.'], ...commonFaqEn] },
  { slug: 'jasa-website-hotel', nav: 'Hotels & accommodation', title: 'Hotel & Villa Website and Booking Systems',
    desc: 'Websites and booking flows for villas, accommodation providers, and local services in Bali.',
    metaDesc: 'Website and booking systems for villas, hotels, and accommodation in Bali. Let guests check availability and book while keeping room schedules organized.',
    intro: 'Guests want quick answers: which rooms are available, what they cost, and how to book. A clear website and booking flow can reduce repetitive chats and help guests find your property on Google.',
    related: 'website-atau-aplikasi', pricing: 'website' as const,
    pains: ['Guests repeatedly ask about availability in chat', 'Room schedules can overlap', 'Your business is hard to find on Google'],
    features: ['Room and amenity pages', 'Booking form or booking system', 'WhatsApp button', 'Booking and schedule dashboard'],
    faq: [['Can it connect to OTAs?', 'That depends on the API access the platform provides. We will check the requirements before estimating the work.'], ...commonFaqEn] },
  { slug: 'jasa-aplikasi-mobile-bali', nav: 'Mobile apps', title: 'Mobile App Development in Bali',
    desc: 'Android and iPhone apps for businesses, startups, and institutions in Bali.',
    metaDesc: 'Android and iPhone app development in Bali for businesses, startups, and institutions. Review the design, get weekly updates, and launch in app stores.',
    intro: 'Have an app idea but are not sure where to start? We help prioritize the features for a useful first release, share the proposed design, then build and publish it to the Play Store and App Store.',
    related: 'website-atau-aplikasi', pricing: 'aplikasi' as const,
    pains: ['You have an idea but do not know where to start', 'Field teams still rely on paper forms', 'Customers want to place orders from their phones'],
    features: ['Review the design before development', 'Android and iPhone', 'Offline support when needed', 'Help publishing to Google Play and the App Store'],
    faq: [['Can you publish the app to the app stores?', 'Yes. Publishing to Google Play or the App Store is part of go-live. Developer account fees charged by Google and Apple are separate.'], ...commonFaqEn] },
  { slug: 'jasa-sistem-informasi', nav: 'Clinics, logistics & institutions', title: 'Business Information Systems Development',
    desc: 'Information systems and dashboards for clinics, logistics, agriculture, cooperatives, and institutions.',
    metaDesc: 'Information systems and dashboards for clinics, logistics, agriculture, cooperatives, and institutions. Centralize data, automate reports, and manage access.',
    intro: 'When each team stores data separately, managers have to wait for reports before making decisions. An information system brings that data together, displays it in a dashboard, and controls who can access it.',
    related: 'biaya-membuat-aplikasi', pricing: 'aplikasi' as const,
    pains: ['Each team keeps data in separate places', 'Managers wait for reports to make decisions', 'Data access permissions are unclear'],
    features: ['Centralized data', 'Dashboards and reports', 'Role-based access', 'Integration with existing systems'],
    faq: [['Can you migrate our existing data?', 'Often, yes—for example, from spreadsheets or an older database. We first review the format and data quality.'], ...commonFaqEn] },
];

export const articlesEn = [
  { slug: 'biaya-membuat-aplikasi', date: '2026-12-14', updated: '2026-12-14', service: 'jasa-aplikasi-kasir',
    title: 'How Much Does It Cost to Build a Business App?',
    desc: 'What affects business app costs, how to choose the right scope, and ways to manage your budget without losing essential features.',
    body: [
      ['Websites and apps have different costs', 'A business profile website is usually the simplest option because it shares information and contact details. A website with booking requires more work. Apps for daily operations, such as POS and inventory, depend on the features and platforms involved. Systems for multiple branches or institutions are scoped to each organization.'],
      ['What affects the cost', 'The number of platforms (web, Android, iPhone), features, dedicated server and database requirements, integrations such as payments or accounting, and data security. More user roles—such as owner, cashier, and warehouse staff—also mean more screens and workflows.'],
      ['How to manage your budget', 'Start with the tasks your team handles every day. List the work that causes the most friction and make that the first release. Add features after the initial version proves useful. A mobile-friendly web system can also cost less than building Android and iPhone apps at the same time.'],
      ['Costs after launch', 'Budget for hosting, domain renewal, app-store developer accounts, and maintenance. Ask for a breakdown before work begins so there are no surprises later.'],
      ['Questions to ask before signing', 'What is included in the price? How long is bug-fix support? What are the payment milestones? Who owns the code and data after delivery? Written answers help protect both you and your developer.'],
    ] },
  { slug: 'website-atau-aplikasi', date: '2026-12-14', updated: '2026-12-14', service: 'jasa-website-hotel',
    title: 'Website or App: Which Should You Build First?',
    desc: 'A practical guide to choosing between a website and a mobile app before investing your budget.',
    body: [
      ['Choose a website if', 'Your main goal is to be found on Google, explain your products or services, and receive customer inquiries. Anyone can open a website without downloading anything.'],
      ['Choose an app if', 'People will use it repeatedly, need notifications, use the camera or location, or need it to work offline—for example, a field team.'],
      ['A practical middle ground', 'A mobile-friendly web system is often enough for a first release and can cost less. If usage grows and customers need phone-specific features, an app can later use the same data.'],
      ['Examples in Bali', 'Villas and accommodation providers often need a website first so guests can find them. Shops and cafes may need a POS app for daily staff use. Agriculture and logistics field teams may need an app that works offline.'],
    ] },
];
