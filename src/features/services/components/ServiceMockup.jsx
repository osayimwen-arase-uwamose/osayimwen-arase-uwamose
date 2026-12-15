// Little UI illustrations for each service (the phone-style tiles from the design).

const bar = (w, c = 'bg-[#c9cef0]') => <div className={`h-1.5 rounded-full ${c} ${w}`} />;

function Frame({ children, dark = false, bg, className = '' }) {
  return (
    <div className={`flex aspect-[3/4.3] w-full flex-col overflow-hidden rounded-xl shadow-lg shadow-black/30 ${bg || (dark ? 'bg-[#1b1646]' : 'bg-paper')} ${className}`}>
      <div className={`flex gap-1 px-2.5 py-2 ${dark ? 'bg-black/20' : 'bg-[#dfe3fb]'}`}>
        {[0, 1, 2].map((i) => <span key={i} className={`size-1.5 rounded-full ${dark ? 'bg-white/40' : 'bg-[#8a93cf]'}`} />)}
      </div>
      {children}
    </div>
  );
}

const Btn = ({ children, tone = 'bg-ink-950 text-white' }) => (
  <div className={`mx-2.5 mb-2.5 mt-auto rounded-md py-1.5 text-center text-[8px] font-extrabold tracking-wider ${tone}`}>{children}</div>
);

const variants = {
  ecommerce: () => (
    <Frame>
      <div className="grid grid-cols-2 gap-2 p-2.5">
        <div className="aspect-square rounded-lg bg-aqua" /><div className="aspect-square rounded-lg bg-sun" />
        <div className="space-y-1"><div className="text-[8px] font-bold text-ink-950">$00</div>{bar('w-8')}</div>
        <div className="space-y-1"><div className="text-[8px] font-bold text-ink-950">$00</div>{bar('w-6')}</div>
      </div>
      <Btn>ADD TO CART</Btn>
    </Frame>
  ),
  tickets: () => (
    <Frame>
      <div className="flex items-center gap-2 p-2.5">
        <div className="rounded-md bg-ink-950 px-1.5 py-1 text-center leading-none text-white"><div className="text-[6px] font-bold text-aqua">DATE</div><div className="text-[12px] font-extrabold">00</div></div>
        <div className="flex-1 space-y-1">{bar('w-full')}{bar('w-2/3')}</div>
      </div>
      <div className="mx-2.5 rounded-md border-2 border-dashed border-sun bg-sun/20 py-3 text-center text-[8px] font-extrabold text-ink-950">ADMIT ONE</div>
      <Btn>GET TICKETS</Btn>
    </Frame>
  ),
  artist: () => (
    <Frame dark>
      <div className="grid flex-1 place-items-center">
        <div className="text-center">
          <div className="mx-auto grid size-12 place-items-center rounded-full bg-iris"><span className="ml-0.5 border-y-[6px] border-l-[10px] border-y-transparent border-l-white" /></div>
          <div className="mt-3 flex h-8 items-end justify-center gap-1">
            {[40, 75, 55, 100, 65, 85, 45].map((h, i) => <span key={i} className="w-1 rounded-full bg-aqua" style={{ height: `${h}%` }} />)}
          </div>
        </div>
      </div>
      <Btn tone="bg-sun text-ink-950">LATEST RELEASE</Btn>
    </Frame>
  ),
  business: () => (
    <Frame>
      <div className="m-2.5 space-y-1.5 rounded-lg bg-ink-950 p-2.5">{bar('w-3/4', 'bg-white')}{bar('w-1/3', 'bg-iris')}</div>
      <div className="grid grid-cols-3 gap-1.5 px-2.5"><div className="aspect-square rounded-md bg-aqua" /><div className="aspect-square rounded-md bg-sun" /><div className="aspect-square rounded-md bg-iris" /></div>
      <Btn>ENQUIRE</Btn>
    </Frame>
  ),
  cms: () => (
    <Frame className="relative">
      <div className="flex flex-1">
        <div className="w-5 space-y-1 bg-ink-950 p-1 pt-2"><div className="h-1 rounded bg-aqua" /><div className="h-1 rounded bg-iris" /><div className="h-1 rounded bg-white/40" /></div>
        <div className="flex-1 space-y-2 p-2">
          <div className="h-2 w-12 rounded bg-ink-950" />
          <div className="h-5 rounded border border-[#c9cef0] bg-white" /><div className="h-5 rounded border border-[#c9cef0] bg-white" />
          <div className="mt-6 h-3 w-8 rounded-md bg-sun" />
        </div>
      </div>
    </Frame>
  ),
  school: () => (
    <Frame>
      <div className="space-y-2 p-2.5">
        {[['bg-mint', 'w-full'], ['bg-mint', 'w-4/5'], ['border-2 border-sun', 'w-3/5']].map(([dot, w], i) => (
          <div key={i} className="flex items-center gap-1.5"><span className={`size-2 rounded-full ${dot}`} />{bar(w)}</div>
        ))}
      </div>
      <div className="mx-2.5 rounded-md bg-sun py-1.5 text-center text-[8px] font-extrabold text-ink-950">DUE SOON</div>
      <Btn>SUBMIT</Btn>
    </Frame>
  ),
  booking: () => (
    <Frame>
      <div className="grid grid-cols-7 gap-x-1 gap-y-1.5 p-2.5 text-center text-[6px] font-semibold text-ink-700">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} className={i === 8 ? 'rounded bg-ink-950 py-0.5 text-white' : ''}>{i + 1}</span>
        ))}
      </div>
      <div className="mx-2.5 rounded-md bg-[#dfe3fb] py-1.5 text-center text-[8px] font-bold text-ink-950">10:30</div>
      <Btn>CONFIRM</Btn>
    </Frame>
  ),
  portfolio: () => (
    <Frame bg="bg-[#fff3d9]">
      <div className="flex items-center gap-2 p-2.5"><span className="size-5 rounded-full bg-ink-950" /><div className="flex-1 space-y-1">{bar('w-full', 'bg-[#e0c78c]')}{bar('w-1/2', 'bg-[#e0c78c]')}</div></div>
      <div className="grid grid-cols-2 gap-1.5 px-2.5">
        <div className="aspect-[4/3] rounded-md bg-iris" /><div className="aspect-[4/3] rounded-md bg-aqua" />
        <div className="aspect-[4/3] rounded-md bg-sun" /><div className="aspect-[4/3] rounded-md bg-mint" />
      </div>
    </Frame>
  ),
};

export default function ServiceMockup({ type, className = '' }) {
  const Variant = variants[type] || variants.business;
  return <div className={className}><Variant /></div>;
}
