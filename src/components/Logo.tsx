export default function Logo() {
  return (
    <span className="flex shrink-0 items-center gap-2.5">
      <picture className="block shrink-0">
        <source srcSet="/images/apex-logo.webp" type="image/webp" />
        <img
          src="/images/apex-logo.png"
          alt="Apex Duct Cleaning"
          width={500}
          height={500}
          className="h-12 w-12 object-contain sm:h-14 sm:w-14"
          decoding="async"
        />
      </picture>
      <span className="leading-none">
        <span className="block whitespace-nowrap text-lg font-extrabold uppercase tracking-tight text-[#0B2545] sm:text-xl">
          Apex <span className="text-[#0052CC]">Duct</span>
        </span>
        <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.42em] text-slate-500">Cleaning</span>
      </span>
    </span>
  );
}
