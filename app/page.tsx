export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-12 flex items-center justify-center">
      <section className="w-full max-w-lg border border-zinc-200 bg-white rounded-lg p-8 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
          Pemberitahuan
        </p>
        <div className="mt-4 mb-6 h-0.5 w-10 bg-amber-600" aria-hidden="true" />
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 leading-tight">
          Website Sedang Dalam Perbaikan
        </h1>
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-600">
          Seluruh halaman website sedang dalam proses perbaikan dan pembaruan.
          Silakan kunjungi kembali beberapa saat lagi.
        </p>
        <div className="mt-8 pt-5 border-t border-zinc-200 font-mono text-xs text-zinc-500">
          Status: Perbaikan
        </div>
      </section>
    </main>
  );
}
