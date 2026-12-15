// PROJECTS — each belongs to a service via `serviceId` (matches services[].id).
// PLACEHOLDER CONTENT: replace with your real projects. A service with no projects here
// sends visitors to WhatsApp ("I want to see samples for X service") instead.
//
// cost shape: { NGN, USD, GBP }
// bonuses shape: [{ title, terms }]
// gallery shape: [{ src?, caption }]

export const projects = [
  {
    id: 'kora-threads-store', serviceId: 'e-commerce-websites',
    title: 'Kora Threads Online Store', client: 'Kora Threads', yearCompleted: 2026,
    summary: 'A full online store for a Lagos fashion label, replacing orders taken through DMs.',
    description: 'Kora Threads sold exclusively through social media and handled orders by hand. I designed and built a storefront with a product catalogue, cart, online payment and an admin view for orders and stock, so the team could sell around the clock without manual follow-up.',
    cost: { NGN: 450000, USD: 320, GBP: 250 },
    whatYouGet: ['Custom storefront design', 'Up to 100 products loaded', 'Payment gateway set up', 'Order and inventory dashboard', 'Mobile-first layout', '30 days of support'],
    deliveryTime: '4 weeks',
    bonuses: [{ title: 'Free logo touch-up', terms: 'Included when the project is booked before the end of the quarter.' }],
    cover: null, liveUrl: '',
    gallery: [{ caption: 'Storefront' }, { caption: 'Product page' }, { caption: 'Cart' }],
  },
  {
    id: 'glow-boutique-shop', serviceId: 'e-commerce-websites',
    title: 'Glow Boutique Shop', client: 'Glow Boutique', yearCompleted: 2025,
    summary: 'Beauty product store with stock tracking and delivery-zone pricing.',
    description: 'A compact store for a beauty retailer, featuring delivery-zone pricing, discount codes and a simple stock dashboard.',
    cost: { NGN: 380000, USD: 270, GBP: 210 },
    whatYouGet: ['Storefront and checkout', 'Discount code system', 'Delivery zone pricing', 'Stock dashboard', '14 days of support'],
    deliveryTime: '3 weeks', bonuses: [], cover: null, liveUrl: '',
    gallery: [{ caption: 'Home' }, { caption: 'Checkout' }],
  },
  {
    id: 'lagos-jazz-nights-tickets', serviceId: 'event-ticket-booking-websites',
    title: 'Lagos Jazz Nights Ticketing', client: 'Lagos Jazz Nights', yearCompleted: 2026,
    summary: 'Own-brand ticket site with tiers, payments and an attendee check-in list.',
    description: 'The organisers were sending guests to a third-party ticket platform and losing control of their audience data. This site lets them sell tiered tickets under their own brand and see every registration in one dashboard.',
    cost: { NGN: 380000, USD: 270, GBP: 210 },
    whatYouGet: ['Event landing page', 'Three ticket tiers', 'Online payments', 'Ticket codes by email', 'Attendee check-in list'],
    deliveryTime: '3 weeks',
    bonuses: [{ title: 'Repeat-event discount', terms: '15% off when the same site is reused for a second event within 12 months.' }],
    cover: null, liveUrl: '',
    gallery: [{ caption: 'Event page' }, { caption: 'Ticket tiers' }, { caption: 'Attendee list' }],
  },
  {
    id: 'amara-beats-artist-site', serviceId: 'artist-entertainment-websites',
    title: 'Amara Beats Artist Website', client: 'Amara Beats', yearCompleted: 2026,
    summary: 'Artist home base with releases, tour dates and booking enquiries.',
    description: 'A single place for an emerging artist to present music, upcoming shows and press material, with a booking form that lands straight in her inbox.',
    cost: { NGN: 320000, USD: 230, GBP: 180 },
    whatYouGet: ['Artist home page', 'Release pages with embeds', 'Tour dates manager', 'Booking enquiry form', 'Mailing list sign-up'],
    deliveryTime: '2 weeks', bonuses: [], cover: null, liveUrl: '',
    gallery: [{ caption: 'Home' }, { caption: 'Release' }],
  },
];
