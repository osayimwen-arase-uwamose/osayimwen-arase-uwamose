import { useState } from 'react';
import Icon from './Icon.jsx';
import Modal from './Modal.jsx';

const tints = ['from-aqua/30 to-iris/20', 'from-sun/30 to-iris/20', 'from-iris/30 to-mint/20', 'from-mint/30 to-aqua/20'];

/** items: [{ src?, caption }] — items without a src show a styled placeholder tile. */
export default function Gallery({ items = [] }) {
  const [active, setActive] = useState(null);
  if (!items.length) return null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map((item, i) => (
          <li key={i} className={i === 0 ? 'col-span-2 md:col-span-2 md:row-span-2' : ''}>
            <button
              type="button"
              disabled={!item.src}
              onClick={() => setActive(item)}
              className="group relative block h-full min-h-40 w-full overflow-hidden rounded-2xl border border-white/10 text-left disabled:cursor-default"
            >
              {item.src ? (
                <img src={item.src} alt={item.caption || ''} loading="lazy" className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105" />
              ) : (
                <div className={`absolute inset-0 grid place-items-center bg-gradient-to-br ${tints[i % tints.length]}`}>
                  <Icon name="image" size={30} className="text-white/40" />
                </div>
              )}
              {item.caption && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent p-3 pt-8 text-xs font-semibold">{item.caption}</span>
              )}
            </button>
          </li>
        ))}
      </ul>
      <Modal open={!!active} onClose={() => setActive(null)} title={active?.caption || 'Gallery image'} wide>
        {active && (
          <figure>
            <img src={active.src} alt={active.caption || ''} className="mt-4 w-full rounded-2xl" />
            {active.caption && <figcaption className="mt-3 text-sm text-mist">{active.caption}</figcaption>}
          </figure>
        )}
      </Modal>
    </>
  );
}
