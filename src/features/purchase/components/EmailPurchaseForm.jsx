import { useState } from 'react';
import Modal from '@/shared/components/ui/Modal.jsx';
import Button from '@/shared/components/ui/Button.jsx';
import FormField from './FormField.jsx';
import { submitEmailOrder } from '../lib/submitEmailOrder.js';

const fields = [
  { id: 'name', label: 'Your name', type: 'text', required: true },
  { id: 'email', label: 'Email address', type: 'email', required: true },
  { id: 'phone', label: 'Phone / WhatsApp (optional)', type: 'tel' },
  { id: 'message', label: 'Tell me about your project', type: 'textarea', required: true, placeholder: "What do you want to achieve? Any deadline?" },
];

export default function EmailPurchaseForm({ service, onClose }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const set = (id, v) => setValues((s) => ({ ...s, [id]: v }));

  async function onSubmit(e) {
    e.preventDefault();
    const next = {};
    fields.forEach((f) => { if (f.required && !values[f.id]?.trim()) next[f.id] = 'This field is required.'; });
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus('sending');
    try {
      await submitEmailOrder({ service, ...values });
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <Modal open={!!service} onClose={onClose} title="Send an enquiry">
      {status === 'sent' ? (
        <div className="py-6 text-center">
          <h2 className="display-caps text-2xl">Message ready</h2>
          <p className="mx-auto mt-3 max-w-sm text-sm text-mist">Thanks! I will get back to you about “{service?.title}” as soon as I can.</p>
          <Button className="mt-6" onClick={onClose}>Close</Button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <div className="pr-10">
            <h2 className="display-caps text-2xl">Send an enquiry</h2>
            <p className="mt-2 text-sm text-mist">{service?.title}</p>
          </div>
          {fields.map((f) => <FormField key={f.id} field={f} value={values[f.id]} onChange={set} error={errors[f.id]} />)}
          {status === 'failed' && <p className="text-sm text-sun">Something went wrong sending that. Please try again.</p>}
          <Button type="submit" variant="accent" className="w-full" disabled={status === 'sending'} iconRight="arrow">
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </Button>
        </form>
      )}
    </Modal>
  );
}
