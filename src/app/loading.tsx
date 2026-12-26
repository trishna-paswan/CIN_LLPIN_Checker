export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="h-16 border-b border-[#E2E8F0] bg-white" />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-8 w-64 animate-pulse rounded-md bg-slate-200/70" />
        <div className="mt-3 h-5 w-96 max-w-full animate-pulse rounded-md bg-slate-200/50" />
        <div className="mt-8 h-64 animate-pulse rounded-xl border border-[#E2E8F0] bg-white" />
      </main>
    </div>
  );
}
