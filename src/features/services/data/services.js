// SERVICES — one record per card. `details` powers the "View more details" page.
// PLACEHOLDER CONTENT: prices, timelines, feedback and use-cases below are sample values.
// Replace them with your real figures before launch.
//
// cost shape: { NGN, USD, GBP }  (any may be omitted; hide a currency in shared/data/currencies.js)
// gallery shape: [{ src?: '/images/...', caption }]  (no src => placeholder tile)

export const services = [
  {
    id: 'e-commerce-websites', slug: 'e-commerce-websites', number: '01', icon: 'cart', mockup: 'ecommerce',
    title: 'E-commerce websites',
    tagline: 'Open your digital store. Close more sales.',
    bullets: ['Sell your products online', 'Accept orders and payments', 'Manage inventory and customers', 'Turn visitors into paying customers'],
    details: {
      featuresIncluded: ['Product catalogue with categories and search', 'Cart and checkout flow', 'Payment gateway integration', 'Order and inventory dashboard', 'Customer accounts and order history', 'Mobile-first responsive design'],
      timeTaken: '3 – 5 weeks',
      cost: { NGN: 450000, USD: 320, GBP: 250 },
      clientFeedback: { quote: 'Orders now come in while I sleep. I stopped handling sales through DMs entirely.', name: 'Sample Client', role: 'Fashion retailer' },
      recentUseCase: { brand: 'Kora Threads', summary: 'Used the store to run a weekend flash sale and process orders without a single manual invoice.', date: '2026' },
      gallery: [{ caption: 'Storefront home' }, { caption: 'Product page' }, { caption: 'Checkout' }, { caption: 'Admin orders view' }],
    },
  },
  {
    id: 'event-ticket-booking-websites', slug: 'event-ticket-booking-websites', number: '02', icon: 'ticket', mockup: 'tickets',
    title: 'Event & ticket booking websites',
    tagline: 'Promote your event. Sell your tickets. Fill your venue.',
    bullets: ['Sell event tickets online', 'Manage ticket categories and sales', 'Track registrations and attendees', 'Simplify event management'],
    details: {
      featuresIncluded: ['Event pages with schedule and venue info', 'Multiple ticket tiers and quantities', 'Online ticket payments', 'Ticket delivery with unique codes', 'Attendee list and check-in view', 'Sales and registration tracking'],
      timeTaken: '2 – 4 weeks',
      cost: { NGN: 380000, USD: 270, GBP: 210 },
      clientFeedback: { quote: 'Our guests buy tickets on our own site now, not on a third-party platform.', name: 'Sample Client', role: 'Event organiser' },
      recentUseCase: { brand: 'Lagos Jazz Nights', summary: 'Sold out a 400-seat evening using the site for ticket tiers and attendee tracking.', date: '2026' },
      gallery: [{ caption: 'Event landing page' }, { caption: 'Ticket selection' }, { caption: 'Attendee dashboard' }],
    },
  },
  {
    id: 'artist-entertainment-websites', slug: 'artist-entertainment-websites', number: '03', icon: 'music', mockup: 'artist',
    title: 'Artist & entertainment websites',
    tagline: 'Build your brand. Manage your talent. Grow your audience.',
    bullets: ['Professional artist websites and portfolios', 'Music, video and event showcases', 'Artist management dashboards', 'Manage releases, appearances and promotions'],
    details: {
      featuresIncluded: ['Artist bio and press kit', 'Music and video embeds', 'Releases and tour dates manager', 'Booking enquiry form', 'Mailing list sign-up', 'Admin dashboard for the roster'],
      timeTaken: '2 – 3 weeks',
      cost: { NGN: 320000, USD: 230, GBP: 180 },
      clientFeedback: { quote: 'Promoters finally find everything about me in one place.', name: 'Sample Client', role: 'Recording artist' },
      recentUseCase: { brand: 'Amara Beats', summary: 'Launched a single with a dedicated release page and collected booking enquiries directly.', date: '2026' },
      gallery: [{ caption: 'Artist home' }, { caption: 'Release page' }, { caption: 'Tour dates' }],
    },
  },
  {
    id: 'custom-business-websites', slug: 'custom-business-websites', number: '04', icon: 'browser', mockup: 'business',
    title: 'Custom business websites',
    tagline: 'Give your business the professional online presence it deserves.',
    bullets: ['Company and corporate websites', 'Business landing pages', 'Service and product showcases', 'Online enquiries and customer engagement'],
    details: {
      featuresIncluded: ['Custom design built around your brand', 'Services and about pages', 'Enquiry and contact forms', 'Basic SEO and fast loading', 'Social and map integration', 'Mobile-friendly layout'],
      timeTaken: '2 – 3 weeks',
      cost: { NGN: 280000, USD: 200, GBP: 160 },
      clientFeedback: { quote: 'Clients take us more seriously since the site went live.', name: 'Sample Client', role: 'Consultancy owner' },
      recentUseCase: { brand: 'Northline Advisory', summary: 'Replaced a social-only presence with a site that now generates weekly enquiries.', date: '2026' },
      gallery: [{ caption: 'Home' }, { caption: 'Services' }, { caption: 'Contact' }],
    },
  },
  {
    id: 'easy-to-update-content-management', slug: 'easy-to-update-content-management', number: '05', icon: 'sliders', mockup: 'cms',
    title: 'Easy-to-update content management',
    tagline: 'Your website. Your content. Your control.',
    bullets: ['Update your site without calling a developer', 'Add and edit content, upload images', 'Manage events, products and announcements', 'Control it all from a private dashboard'],
    details: {
      featuresIncluded: ['Private admin login', 'Edit text, images and pages', 'Manage products, events or posts', 'Simple guided editor', 'Draft and publish control', 'Short walkthrough on handover'],
      timeTaken: '1 – 2 weeks (added to a build)',
      cost: { NGN: 150000, USD: 110, GBP: 85 },
      clientFeedback: { quote: 'I change prices and photos myself in minutes.', name: 'Sample Client', role: 'Restaurant owner' },
      recentUseCase: { brand: 'Mama Tolu Kitchen', summary: 'Updates the weekly menu and announcements from a phone, no developer needed.', date: '2026' },
      gallery: [{ caption: 'Dashboard' }, { caption: 'Editor' }],
    },
  },
  {
    id: 'school-educational-platforms', slug: 'school-educational-platforms', number: '06', icon: 'cap', mockup: 'school',
    title: 'School & educational platforms',
    tagline: 'Simplify submissions. Keep everyone informed.',
    bullets: ['Online assignment submission', 'Deadline tracking and reminders', 'School announcements and notifications', 'Student dashboards and activity tracking'],
    details: {
      featuresIncluded: ['Student and teacher accounts', 'Assignment upload and review', 'Deadline reminders', 'Announcement board', 'Student activity dashboard', 'Role-based access'],
      timeTaken: '5 – 8 weeks',
      cost: { NGN: 750000, USD: 530, GBP: 420 },
      clientFeedback: { quote: 'Submissions are organised and nobody argues about deadlines anymore.', name: 'Sample Client', role: 'School administrator' },
      recentUseCase: { brand: 'Brightway Academy', summary: 'Moved term assignments and notices onto one platform for staff and students.', date: '2026' },
      gallery: [{ caption: 'Student dashboard' }, { caption: 'Submission page' }, { caption: 'Announcements' }],
    },
  },
  {
    id: 'booking-appointment-websites', slug: 'booking-appointment-websites', number: '07', icon: 'calendar', mockup: 'booking',
    title: 'Data scraping web apps',
    tagline: 'Let customers book your services anytime.',
    bullets: ['Online appointment scheduling', 'Service booking and reservations', 'Customer booking management', 'Automated booking confirmations'],
    details: {
      featuresIncluded: ['Live availability calendar', 'Service and time-slot selection', 'Automatic confirmations', 'Reschedule and cancel flow', 'Booking management dashboard', 'Optional deposits'],
      timeTaken: '2 – 4 weeks',
      cost: { NGN: 350000, USD: 250, GBP: 195 },
      clientFeedback: { quote: 'No more back-and-forth messages to fix a time.', name: 'Sample Client', role: 'Salon owner' },
      recentUseCase: { brand: 'Glow Studio', summary: 'Customers book and confirm appointments themselves around the clock.', date: '2026' },
      gallery: [{ caption: 'Calendar view' }, { caption: 'Confirmation' }],
    },
  },
  {
    id: 'portfolios-professional-websites', slug: 'portfolios-professional-websites', number: '08', icon: 'user', mockup: 'portfolio',
    title: 'Portfolios & professional websites',
    tagline: 'Showcase your work. Make yourself discoverable.',
    bullets: ['Professional portfolios', 'Personal branding websites', 'Online CVs and professional profiles', 'Creative showcases'],
    details: {
      featuresIncluded: ['Project showcase grid', 'About and CV pages', 'Downloadable resume', 'Contact and social links', 'Fast, SEO-friendly pages', 'Your own domain setup help'],
      timeTaken: '1 – 2 weeks',
      cost: { NGN: 180000, USD: 130, GBP: 100 },
      clientFeedback: { quote: 'I send one link now and recruiters see everything.', name: 'Sample Client', role: 'Product designer' },
      recentUseCase: { brand: 'Ife Adeyemi Studio', summary: 'Landed freelance work within weeks of launching the portfolio.', date: '2026' },
      gallery: [{ caption: 'Portfolio home' }, { caption: 'Case study' }],
    },
  },
];
