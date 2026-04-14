export function LoadingScreen() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-4">
      <div className="w-8 h-8 border-2 border-[#c5a059]/20 border-t-[#c5a059] rounded-full animate-spin" />

      <p className="text-[#c5a059] text-[0.7rem] tracking-[4px] uppercase animate-pulse">
        Preparando detalhes
      </p>
    </div>
  );
}
