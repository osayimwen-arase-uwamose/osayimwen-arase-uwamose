const base = 'w-full rounded-xl border border-white/10 bg-ink-900 px-4 py-3 text-sm text-paper placeholder:text-mist/60 transition focus:border-aqua focus:outline-none';

/** Renders a field from a data-file definition: { id, label, type, required, options, placeholder }. */
export default function FormField({ field, value, onChange, error }) {
  const id = `f-${field.id}`;
  const common = { id, name: field.id, value: value ?? '', required: field.required, placeholder: field.placeholder, 'aria-invalid': !!error, className: base };
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {field.label}{field.required && <span className="text-sun"> *</span>}
      </label>
      {field.type === 'textarea' ? (
        <textarea rows={3} {...common} onChange={(e) => onChange(field.id, e.target.value)} />
      ) : field.type === 'select' ? (
        <select {...common} onChange={(e) => onChange(field.id, e.target.value)}>
          <option value="">Select…</option>
          {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type={field.type || 'text'} {...common} onChange={(e) => onChange(field.id, e.target.value)} />
      )}
      {error && <p className="mt-1 text-xs text-sun">{error}</p>}
    </div>
  );
}
