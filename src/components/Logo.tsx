export default function Logo() {
  return (
    <span className="flex items-center gap-3">
      <img src="/images/apex-logo-transparent.webp" alt="Apex Duct Cleaning logo" width={52} height={61} className="h-12 w-auto object-contain" />
      <span className="flex flex-col leading-none">
        <span className="text-xl font-black uppercase tracking-tight text-[#0B2545]">Apex <span className="text-[#0052CC]">Duct</span></span>
        <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.35em] text-[#0B2545]">Cleaning</span>
      </span>
    </span>
  );
}
