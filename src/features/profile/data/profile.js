// YOUR DETAILS — edit here once and the whole site updates.
// Shape maps 1:1 to a single-document Mongo collection or a one-row SQL table.
export const profile = {
  name: 'Osayimwen A. Uwamose',
  shortName: 'Osayimwen',
  initials: 'OU',
  role: 'Full-Stack Web Developer',
  badge: 'Full Stack Web Development',
  portrait: {
    // Drop your photo at public/images/portrait.jpg (or change this path).
    // A monogram is shown automatically until the file exists.
    src: '/images/portrait.jpg',
    alt: 'Portrait of Osayimwen A. Uwamose',
  },
  contact: {
    // `number` is digits only, with country code and no "+" (used for wa.me links).
    whatsapp: { number: '2347069400682', display: '+2347069400682' },
    phone: { number: '+2347069400682', display: '+2347069400682' },
    email: 'mail@osayimwenuwamose.com',
    portfolio: { label: 'github.com/osayimwen-arase-uwamose', url: 'https://github.com/osayimwen-arase-uwamose' },
  },
  // {service} is replaced with the service title.
  whatsappMessages: {
    general: "Hello Osayimwen Uwamose, I'd like to build a website.",
    purchase: 'Hello Osayimwen Uwamose, I want to purchase this service: {service}',
    samples: 'Hello Osayimwen Uwamose, I want to see samples for {service} service',
  },
};
