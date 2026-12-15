import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { executePurchaseMode, handleServicePurchaseMode } from '../lib/handleServicePurchaseMode.js';
import ModeSelectorModal from '../components/ModeSelectorModal.jsx';
import EmailPurchaseForm from '../components/EmailPurchaseForm.jsx';

const PurchaseContext = createContext(null);

/** Owns the purchase UI state (mode picker + email form) so any "Purchase" button can trigger it. */
export function PurchaseProvider({ children }) {
  const navigate = useNavigate();
  const [selectorService, setSelectorService] = useState(null);
  const [emailService, setEmailService] = useState(null);

  const ctx = useMemo(
    () => ({ navigate, openEmailForm: setEmailService, openModeSelector: setSelectorService }),
    [navigate]
  );

  const startPurchase = useCallback((service) => handleServicePurchaseMode(service, ctx), [ctx]);

  // The selected value decides which flow runs next.
  const onSelectMode = (mode) => {
    const service = selectorService;
    setSelectorService(null);
    executePurchaseMode(mode, service, ctx);
  };

  // While the enquiry form is open, that service's purchase button is disabled.
  const isBusy = useCallback((serviceId) => emailService?.id === serviceId, [emailService]);

  const value = useMemo(() => ({ startPurchase, isBusy }), [startPurchase, isBusy]);

  return (
    <PurchaseContext.Provider value={value}>
      {children}
      <ModeSelectorModal service={selectorService} onClose={() => setSelectorService(null)} onSelect={onSelectMode} />
      <EmailPurchaseForm key={emailService?.id || 'none'} service={emailService} onClose={() => setEmailService(null)} />
    </PurchaseContext.Provider>
  );
}

export function usePurchase() {
  const value = useContext(PurchaseContext);
  if (!value) throw new Error('usePurchase must be used inside <PurchaseProvider>');
  return value;
}
