import { useRef, useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';

type Props = {
  title: string;
  caption: string;
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  width: number;
  height: number;
  beforeSrcSet?: string;
  afterSrcSet?: string;
  sizes?: string;
  wide?: boolean;
};

function Compare({ title, caption, before, after, beforeAlt, afterAlt, width, height, beforeSrcSet, afterSrcSet, sizes, wide }: Props) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <figure className="min-w-0">
      <div
        ref={ref}
        className={`relative touch-none select-none overflow-hidden rounded-[28px] border-4 border-white shadow-2xl shadow-blue-900/15 ${wide ? 'aspect-[16/10] sm:aspect-[21/9]' : 'aspect-[4/3]'}`}
        onPointerDown={(e) => { dragging.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); update(e.clientX); }}
        onPointerMove={(e) => { if (dragging.current) update(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        <img src={after} srcSet={afterSrcSet} sizes={sizes} alt={afterAlt} width={width} height={height} loading="lazy" draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-center" />
        <img src={before} srcSet={beforeSrcSet} sizes={sizes} alt={beforeAlt} width={width} height={height} loading="lazy" draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-center"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
        <span className="absolute left-4 top-4 rounded-full bg-[#0B2545]/85 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">Before</span>
        <span className="absolute right-4 top-4 rounded-full bg-blue-600/90 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">After</span>
        <div className="absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(11,37,69,.45)]" style={{ left: `${pos}%` }} aria-hidden="true" />
        <div className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0B2545] shadow-xl" style={{ left: `${pos}%` }} aria-hidden="true">
          <ChevronsLeftRight size={22} />
        </div>
        <input
          type="range" min={4} max={96} value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`${title} before and after comparison slider`}
          className="absolute inset-x-6 bottom-4 h-2 w-[calc(100%-3rem)] cursor-ew-resize appearance-none rounded-full bg-white/70 accent-blue-600 opacity-0 focus:opacity-100"
        />
      </div>
      <figcaption className="mt-5 text-center">
        <span className="block text-xl font-bold text-slate-900">{title}</span>
        <span className="mt-1 block text-slate-600">{caption}</span>
      </figcaption>
    </figure>
  );
}

export default function BeforeAfter() {
  return (
    <section className="bg-white py-14 lg:py-24" aria-label="Before and after cleaning results">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-blue-600">See the Difference</span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">Transform Your Air Quality</h2>
          <p className="mt-6 text-xl leading-relaxed text-slate-600">
            Drag the handle to compare. Professional cleaning removes years of hidden buildup, with a written scope first and payment after the job is done.
          </p>
        </div>
        <div className="mx-auto mb-10 max-w-6xl">
          <Compare
            wide
            title="Inside a Real Air Duct"
            caption="Thick dust buildup cleared from a rectangular duct"
            before="/images/duct-before-cleaning-heavy-dust.webp"
            after="/images/duct-after-cleaning-clean-interior.webp"
            beforeSrcSet="/images/duct-before-cleaning-heavy-dust-640.webp 640w, /images/duct-before-cleaning-heavy-dust.webp 982w"
            afterSrcSet="/images/duct-after-cleaning-clean-interior-640.webp 640w, /images/duct-after-cleaning-clean-interior.webp 982w"
            sizes="(min-width: 1152px) 1152px, 100vw"
            beforeAlt="Rectangular air duct interior coated in thick gray dust buildup before cleaning"
            afterAlt="Rectangular air duct interior clean and clear after professional duct cleaning"
            width={982} height={424}
          />
        </div>
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <Compare
            title="Air Duct Cleaning"
            caption="Removing years of dust and debris buildup"
            before="/images/air-duct-before-cleaning.webp"
            after="/images/air-duct-after-cleaning.webp"
            beforeSrcSet="/images/air-duct-before-cleaning-640.webp 640w, /images/air-duct-before-cleaning.webp 1184w"
            afterSrcSet="/images/air-duct-after-cleaning-640.webp 640w, /images/air-duct-after-cleaning.webp 1184w"
            sizes="(min-width: 768px) 50vw, 100vw"
            beforeAlt="Dirty air duct interior with heavy dust and cobweb buildup before cleaning"
            afterAlt="Clean air duct interior after professional duct cleaning"
            width={1184} height={864}
          />
          <Compare
            title="Dryer Vent Cleaning"
            caption="Clearing lint buildup for safer, faster drying"
            before="/images/dryer-vent-before-cleaning.webp"
            after="/images/dryer-vent-after-cleaning.webp"
            beforeAlt="Dryer vent completely clogged with lint before cleaning"
            afterAlt="Dryer vent clear and clean after lint removal"
            width={590} height={393}
          />
        </div>
      </div>
    </section>
  );
}
