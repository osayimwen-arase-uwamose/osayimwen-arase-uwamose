import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Container from '@/shared/components/ui/Container.jsx';
import Button from '@/shared/components/ui/Button.jsx';
import Icon from '@/shared/components/ui/Icon.jsx';
import { enabledCurrencies } from '@/shared/data/currencies.js';
import { formatMoney } from '@/shared/lib/currency.js';
import { getServiceBySlug } from '@/features/services/lib/serviceHelpers.js';
import { PURCHASE_MODES } from '../data/purchaseModes.js';
import { commonQuestions, customerFields, serviceQuestions } from '../data/checkoutQuestions.js';
import { submitCheckout } from '../lib/submitCheckout.js';
import FormField from '../components/FormField.jsx';

export default function CheckoutPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  const priced = useMemo(() => (service ? enabledCurrencies.filter((c) => service.details.cost?.[c] != null) : []), [service]);
  const [currency, setCurrency] = useState(priced[0]);
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);
  const [busy, setBusy] = useState(false);

  if (!service) return <Navigate to="/services" replace />;
  if (!PURCHASE_MODES.EPAYMENT) return <Navigate to={`/services/${service.slug}`} replace />;

  const questions = [...commonQuestions, ...(serviceQuestions[service.id] || [])];
  const allFields = [...customerFields, ...questions];
  const set = (id, v) => setValues((s) => ({ ...s, [id]: v }));
  const amount = currency ? service.details.cost[currency] : null;

  async function onSubmit(e) {
    e.preventDefault();
    const next = {};
    allFields.forEach((f) => { if (f.required && !values[f.id]?.trim()) next[f.id] = 'This field is required.'; });
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`f-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    const customer = Object.fromEntries(customerFields.map((f) => [f.id, values[f.id]]));
    const answers = Object.fromEntries(questions.map((q) => [q.id, values[q.id] ?? '']));
    setOrder(await submitCheckout({ service, currency, amount, customer, answers }));
    setBusy(false);
  }

  if (order) {
    return (
      <Container className="max-w-xl py-24 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-mint/20 text-mint"><Icon name="circleCheck" size={30} /></span>
        <h1 className="display-caps mt-6 text-4xl">Order received</h1>
        <p className="mt-4 text-mist">Reference <strong className="text-paper">{order.reference}</strong>. I will be in touch about “{service.title}”.</p>
        <Button to="/" className="mt-8">Back to home</Button>
      </Container>
    );
  }

  return (
    <Container className="py-12">
      <Link to={`/services/${service.slug}`} className="text-sm font-semibold text-aqua hover:text-white">← Back to {service.title}</Link>
      <h1 className="display-caps mt-4 text-4xl sm:text-5xl">Checkout</h1>

      <form onSubmit={onSubmit} noValidate className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <section className="card space-y-4 p-6">
            <h2 className="font-display text-xl font-extrabold uppercase">Your details</h2>
            {customerFields.map((f) => <FormField key={f.id} field={f} value={values[f.id]} onChange={set} error={errors[f.id]} />)}
          </section>
          <section className="card space-y-4 p-6">
            <h2 className="font-display text-xl font-extrabold uppercase">About your project</h2>
            <p className="text-sm text-mist">A few quick questions so I can start with everything I need.</p>
            {questions.map((f) => <FormField key={f.id} field={f} value={values[f.id]} onChange={set} error={errors[f.id]} />)}
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card space-y-5 p-6">
            <h2 className="font-display text-xl font-extrabold uppercase">Summary</h2>
            <div><p className="font-bold">{service.title}</p><p className="mt-1 text-sm text-mist">Delivery: {service.details.timeTaken}</p></div>
            {priced.length > 1 && (
              <div className="flex gap-2" role="radiogroup" aria-label="Currency">
                {priced.map((c) => (
                  <button key={c} type="button" role="radio" aria-checked={c === currency} onClick={() => setCurrency(c)}
                    className={`rounded-full border px-4 py-1.5 text-sm font-bold transition ${c === currency ? 'border-aqua bg-aqua text-ink-950' : 'border-white/15 text-mist hover:border-aqua'}`}>{c}</button>
                ))}
              </div>
            )}
            <div className="flex items-end justify-between border-t border-white/10 pt-4">
              <span className="text-sm text-mist">Total</span>
              <span className="font-display text-3xl font-extrabold">{amount != null ? formatMoney(currency, amount) : 'Custom quote'}</span>
            </div>
            <Button type="submit" variant="accent" size="lg" className="w-full" disabled={busy} icon="lock">{busy ? 'Processing…' : 'Place order'}</Button>
          </div>
        </aside>
      </form>
    </Container>
  );
}
