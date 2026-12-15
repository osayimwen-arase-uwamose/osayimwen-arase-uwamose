// PROBLEMS ADDRESSED — one slide each: client problem -> my solution -> outcome.
// Images are OPTIONAL: any image field left out (or null) is simply not displayed.
// PLACEHOLDER CONTENT: replace with real client stories and real results.
//
// Mongo/SQL-friendly: serviceId is the foreign key to services.

export const slideshowConfig = {
  autoplayMs: 8000, // seconds between automatic slides, in milliseconds
};

export const problems = [
  {
    id: 'ticket-settlement', 
    serviceId: 'event-ticket-booking-websites', 
    label: 'Event organiser',
    problem: { 
      quote: "I spend a lot of time organising class submissions and sometimes make spelling errors when listing names", 
      image: null 
    },
    solution: { 
      title: 'An interactive platform to manage submissions and list names as spelt by class members on sign up', description: 'I built a branded ticketing site with tiers, online payment and automatic ticket codes, so buyers never leave the event brand.', 
      image: null 
    },
    outcome: { 
      title: 'Sales stay in-house', 
      description: 'Every sale and attendee now sits in one dashboard, with no third-party platform in between.', metric: { 
        value: '100%', 
        label: 'of ticket sales on their own site' 
      }, 
      image: null },
  },
  {
    id: 'dm-orders', serviceId: 'e-commerce-websites', label: 'Fashion retailer',
    problem: { quote: 'Customers send orders by DM and I lose half of them in the chat.', image: null },
    solution: { title: 'A real online store', description: 'I created a storefront with cart, checkout and an order dashboard so every order is captured and tracked.', image: null },
    outcome: { title: 'Orders arrive on their own', description: 'The team stopped copying orders from chats and sells outside working hours.', metric: { value: '24/7', label: 'store open, no manual invoicing' }, image: null },
  },
  {
    id: 'developer-for-edits', serviceId: 'easy-to-update-content-management', label: 'Restaurant owner',
    problem: { quote: 'Every small change to my website means calling a developer and waiting.', image: null },
    solution: { title: 'A private content dashboard', description: 'I added an admin area where menus, photos and announcements are edited with a simple guided editor.', image: null },
    outcome: { title: 'Edits in minutes', description: 'The owner updates the site herself, from her phone, whenever something changes.', metric: { value: '0', label: 'developer calls for content changes' }, image: null },
  },
  {
    id: 'online-portfolio', serviceId: 'portfolios-professional-websites', label: 'Videographer and photographer',
    problem: { quote: 'I do not have a professional display of my works', image: null },
    solution: { title: 'Online portfolio', description: 'I built a portfolio where clients can easily view all past works in a gallery', image: null },
    outcome: { title: 'A calmer diary', description: 'Bookings are confirmed instantly and the calendar fills without a single scheduling chat.', metric: { value: 'Auto', label: 'confirmations for every booking' }, image: null },
  },
];
