
export default function LoadingSpinner() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-[9999]">
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-16 h-16 border-4 border-slate-100 border-t-[#0f3b5e] rounded-full shadow-lg"
        />
        <p
          className="text-[#0f3b5e] font-bold tracking-widest uppercase text-sm"
        >
          Loading...
        </p>
      </div>
    </div>
  );
}
