// PURCHASE MODES — flip these to change what "Purchase this service" does everywhere.
//   WHATSAPP : opens WhatsApp with a ready message
//   EMAIL    : opens an enquiry form (name, email, message) that sends an email
//   EPAYMENT : takes the visitor to an online checkout
// One enabled  -> that flow runs immediately.
// Several      -> the visitor picks one first.
// None         -> the button is disabled.
export const PURCHASE_MODES = {
  WHATSAPP: true,
  EMAIL: false,
  EPAYMENT: false,
};

// Wording shown for each mode (selector modal + hint above the button).
export const MODE_META = {
  WHATSAPP: { label: 'Chat on WhatsApp', description: 'Message me directly and we will discuss your project.', icon: 'whatsapp', hint: "Send a message and let's discuss your project." },
  EMAIL: { label: 'Send an enquiry', description: 'Fill in a short form and I will reply by email.', icon: 'mail', hint: "Send a message and let's discuss your project." },
  EPAYMENT: { label: 'Pay online', description: 'Go to secure checkout and tell me about your brand.', icon: 'lock', hint: 'Check out online and answer a few questions about your project.' },
};

export const emailConfig = {
  // Where enquiries go. Leave `endpoint` empty to open the visitor's mail app (mailto).
  // Set it to a form service / your backend URL to POST JSON instead.
  to: 'mail@osayimwenuwamose.com',
  endpoint: '',
  subject: 'Service enquiry: {service}',
};

// Shown when more than one mode is enabled.
export const selectorCopy = {
  title: 'How would you like to proceed?',
  subtitle: 'Choose the way that suits you best.',
};
