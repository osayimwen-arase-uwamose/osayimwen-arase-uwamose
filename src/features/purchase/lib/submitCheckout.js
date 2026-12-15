// CHECKOUT SUBMISSION — no payment gateway is wired up yet.
// Today this records the order in the browser and returns a reference so the whole flow
// can be tested end to end. To go live, replace the body with a call to your backend /
// gateway (Paystack, Flutterwave, Stripe…) and redirect to its payment page.

export async function submitCheckout({ service, currency, amount, customer, answers }) {
  const order = {
    reference: `ORD-${Date.now().toString(36).toUpperCase()}`,
    serviceId: service.id,
    currency,
    amount,
    customer,
    answers,
    createdAt: new Date().toISOString(),
    status: 'pending_payment',
  };
  try {
    const key = 'pending-orders';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    localStorage.setItem(key, JSON.stringify([...existing, order]));
  } catch {
    /* storage unavailable — the flow still completes */
  }
  return order;
}
