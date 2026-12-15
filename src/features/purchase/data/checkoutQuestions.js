// CHECKOUT QUESTIONS — asked on the e-payment checkout so buyers describe their brand
// within the scope of "what you get", instead of free-form requests.
// Edit freely. Field types: text | email | tel | url | textarea | select
//   select needs `options: []`. Add `required: true` to enforce.

export const customerFields = [
  { id: 'fullName', label: 'Your full name', type: 'text', required: true, placeholder: 'e.g. Ada Okafor' },
  { id: 'email', label: 'Email address', type: 'email', required: true, placeholder: 'you@example.com' },
  { id: 'phone', label: 'Phone / WhatsApp number', type: 'tel', required: true, placeholder: '+234…' },
];

// Asked for every service.
export const commonQuestions = [
  { id: 'brandName', label: 'What is your brand or business name?', type: 'text', required: true },
  { id: 'hasLogo', label: 'Do you have a logo?', type: 'select', required: true, options: ['Yes, I will send it', 'No, I do not have one'] },
  { id: 'brandColours', label: 'What are your brand colours?', type: 'text', placeholder: 'e.g. navy and gold, or "not sure"' },
  { id: 'hasDomain', label: 'Do you already own a domain name?', type: 'select', options: ['Yes', 'No', 'Not sure'] },
  { id: 'references', label: 'Links to websites you like (optional)', type: 'textarea', placeholder: 'Paste one link per line' },
];

// Extra questions per service, keyed by service id.
export const serviceQuestions = {
  'e-commerce-websites': [
    { id: 'productCount', label: 'Roughly how many products will you list?', type: 'select', required: true, options: ['1 – 20', '21 – 50', '51 – 100', 'More than 100'] },
    { id: 'deliveryAreas', label: 'Where do you deliver?', type: 'text', placeholder: 'e.g. Nationwide, Lagos only' },
  ],
  'event-ticket-booking-websites': [
    { id: 'eventName', label: 'What is the event called?', type: 'text', required: true },
    { id: 'ticketTiers', label: 'How many ticket types do you need?', type: 'select', options: ['1', '2 – 3', '4 or more'] },
  ],
  'artist-entertainment-websites': [
    { id: 'artistName', label: 'Artist or stage name', type: 'text', required: true },
    { id: 'platforms', label: 'Where is your music or video hosted?', type: 'text', placeholder: 'Spotify, YouTube, Audiomack…' },
  ],
  'custom-business-websites': [
    { id: 'businessType', label: 'What does your business do?', type: 'textarea', required: true },
    { id: 'pagesNeeded', label: 'Which pages do you expect?', type: 'text', placeholder: 'Home, About, Services, Contact…' },
  ],
  'easy-to-update-content-management': [
    { id: 'whatToEdit', label: 'What will you want to update yourself?', type: 'textarea', required: true, placeholder: 'e.g. menu, prices, event listings, photos' },
  ],
  'school-educational-platforms': [
    { id: 'schoolName', label: 'School or institution name', type: 'text', required: true },
    { id: 'studentCount', label: 'Approximate number of students', type: 'select', options: ['Under 100', '100 – 500', '500 – 2,000', 'Over 2,000'] },
  ],
  'booking-appointment-websites': [
    { id: 'servicesOffered', label: 'What services will customers book?', type: 'textarea', required: true },
    { id: 'depositNeeded', label: 'Do you want customers to pay a deposit?', type: 'select', options: ['Yes', 'No', 'Not sure'] },
  ],
  'portfolios-professional-websites': [
    { id: 'profession', label: 'What is your profession or craft?', type: 'text', required: true },
    { id: 'hasContent', label: 'Do you have your work samples ready?', type: 'select', options: ['Yes', 'Partly', 'No'] },
  ],
};
