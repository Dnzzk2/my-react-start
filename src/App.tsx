function App() {
  return (
    <main className="min-h-screen bg-white px-6 py-16 text-zinc-950">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500">Starter Template</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">React + Vite + Tailwind starter</h1>
          <p className="max-w-2xl text-base leading-7 text-zinc-600">
            A minimal starting point with the default Vite demo removed. Keep this page only until the real project
            shell is ready.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href="https://tailwindcss.com/docs/installation/using-vite"
            target="_blank"
            rel="noopener"
            className="rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Tailwind Docs
          </a>
          <a
            href="https://vite.dev/guide/"
            target="_blank"
            rel="noopener"
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:border-zinc-400 hover:text-zinc-950"
          >
            Vite Guide
          </a>
        </div>

        <div className="border-t border-zinc-200 pt-6 text-sm leading-7 text-zinc-600">
          <p>Start with:</p>
          <ul className="mt-3 space-y-2">
            <li>
              Edit <span className="font-medium text-zinc-950">src/App.tsx</span>
            </li>
            <li>
              Keep <span className="font-medium text-zinc-950">src/index.css</span> minimal
            </li>
            <li>
              Run <span className="font-medium text-zinc-950">pnpm dev</span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}

export default App;
