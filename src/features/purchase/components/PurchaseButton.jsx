import Button from '@/shared/components/ui/Button.jsx';
import { MODE_META } from '../data/purchaseModes.js';
import { getEnabledModes } from '../lib/handleServicePurchaseMode.js';
import { usePurchase } from '../context/PurchaseProvider.jsx';

function hintFor(enabled) {
  if (enabled.length === 0) return 'Online purchasing is not available right now.';
  if (enabled.length === 1) return MODE_META[enabled[0]].hint;
  return "Choose how you'd like to get started.";
}

/** "Purchase this service" button with the small hint message right above it. */
export default function PurchaseButton({ service, className = '', size = 'md' }) {
  const { startPurchase, isBusy } = usePurchase();
  const enabled = getEnabledModes();
  const disabled = enabled.length === 0 || isBusy(service.id);

  return (
    <div className={className}>
      <p className="mb-2 text-xs text-mist">{hintFor(enabled)}</p>
      <Button variant="accent" size={size} disabled={disabled} onClick={() => startPurchase(service)} iconRight="arrow" className="w-full sm:w-auto">
        Purchase this service
      </Button>
    </div>
  );
}
