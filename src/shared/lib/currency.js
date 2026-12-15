import { currencies } from '@/shared/data/currencies.js';

export function formatMoney(code, amount) {
  const c = currencies[code];
  if (!c) return String(amount);
  return `${c.symbol}${Number(amount).toLocaleString(c.locale)}`;
}
