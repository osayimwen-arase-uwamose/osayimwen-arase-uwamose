import Modal from '@/shared/components/ui/Modal.jsx';
import Icon from '@/shared/components/ui/Icon.jsx';
import { MODE_META, selectorCopy } from '../data/purchaseModes.js';
import { getEnabledModes } from '../lib/handleServicePurchaseMode.js';

export default function ModeSelectorModal({ service, onClose, onSelect }) {
  return (
    <Modal open={!!service} onClose={onClose} title={selectorCopy.title}>
      <h2 className="display-caps pr-10 text-2xl">{selectorCopy.title}</h2>
      <p className="mt-2 text-sm text-mist">{service?.title} — {selectorCopy.subtitle}</p>
      <ul className="mt-6 space-y-3">
        {getEnabledModes().map((mode) => {
          const meta = MODE_META[mode];
          return (
            <li key={mode}>
              <button
                type="button"
                onClick={() => onSelect(mode)}
                className="group flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-ink-900 p-4 text-left transition hover:border-aqua hover:bg-ink-700"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-aqua/15 text-aqua"><Icon name={meta.icon} /></span>
                <span className="flex-1"><span className="block font-bold">{meta.label}</span><span className="text-sm text-mist">{meta.description}</span></span>
                <Icon name="arrow" className="text-mist transition group-hover:translate-x-1 group-hover:text-aqua" />
              </button>
            </li>
          );
        })}
      </ul>
    </Modal>
  );
}
