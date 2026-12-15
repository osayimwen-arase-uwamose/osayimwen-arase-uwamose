import Icon from '@/shared/components/ui/Icon.jsx';

/** Laptop + phone illustration with floating notification chips. */
export default function HeroDevices() {
  return (
    <div className="relative mx-auto aspect-[1.1/1] w-full max-w-[34rem]" aria-hidden="true">
      <div className="anim-float-slow absolute left-0 top-[14%] w-[82%] -rotate-3 rounded-2xl border-[6px] border-ink-700 bg-paper shadow-2xl shadow-black/50">
        <div className="flex items-center gap-1.5 rounded-t-lg bg-[#dfe3fb] px-3 py-2">
          <span className="h-2 w-8 rounded-full bg-aqua" /><span className="ml-auto h-1.5 w-6 rounded-full bg-ink-700" /><span className="h-1.5 w-6 rounded-full bg-ink-700" /><span className="h-1.5 w-6 rounded-full bg-ink-700" />
        </div>
        <div className="space-y-3 p-4">
          <div className="rounded-xl bg-aqua p-4"><div className="h-2.5 w-3/5 rounded-full bg-ink-950" /><div className="mt-2 h-1.5 w-2/5 rounded-full bg-ink-950/50" /><div className="mt-3 h-4 w-14 rounded-full bg-ink-950" /></div>
          <div className="grid grid-cols-3 gap-3">
            <div className="aspect-[4/3] rounded-lg bg-sun" /><div className="aspect-[4/3] rounded-lg bg-iris" /><div className="aspect-[4/3] rounded-lg bg-mint" />
          </div>
        </div>
      </div>

      <div className="anim-float absolute bottom-0 right-0 w-[34%] rotate-3 rounded-[1.6rem] border-[6px] border-ink-700 bg-paper p-2.5 shadow-2xl shadow-black/60">
        <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-ink-950" />
        <div className="aspect-[4/3] rounded-xl bg-iris" />
        <div className="mt-2 grid grid-cols-2 gap-2"><div className="aspect-square rounded-lg bg-sun" /><div className="aspect-square rounded-lg bg-aqua" /></div>
        <div className="mt-2 rounded-md bg-ink-950 py-1.5 text-center text-[7px] font-extrabold tracking-wider text-white">BOOK NOW</div>
      </div>

      <div className="anim-float absolute left-[26%] top-0 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold leading-tight text-ink-950 shadow-xl">
        <Icon name="circleCheck" size={22} className="text-mint" />New order<br />received
      </div>
      <div className="anim-float-slow absolute bottom-[10%] left-[22%] flex items-center gap-2 rounded-full bg-sun px-4 py-2.5 text-xs font-extrabold leading-tight text-ink-950 shadow-xl">
        <Icon name="ticket" size={20} />Ticket<br />sold
      </div>
    </div>
  );
}
