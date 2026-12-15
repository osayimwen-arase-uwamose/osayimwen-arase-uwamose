import { enabledCurrencies } from '@/shared/data/currencies.js';
import { formatMoney } from '@/shared/lib/currency.js';

/** Renders a cost object like { NGN: 250000, USD: 180, GBP: 140 } in every enabled currency. */
export default function PriceList({ cost, prefix = '', className = '' }) {
  const entries = enabledCurrencies.filter((code) => cost?.[code] != null);
  if (!entries.length) return <span className={`font-semibold text-sun ${className}`}>Custom quote</span>;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {entries.map((code) => (
        <li key={code} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-bold">
          {prefix}{formatMoney(code, cost[code])}
        </li>
      ))}
    </ul>
  );
}
