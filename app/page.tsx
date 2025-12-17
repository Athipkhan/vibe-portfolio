export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col gap-6 px-6 py-16">
      <header className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight">Vibe Portfolio</h1>
        <p className="text-muted-foreground">
          A clean starting point. Edit <code className="font-mono">app/page.tsx</code>.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Next steps</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Add your hero section, projects, and contact info.</li>
          <li>Update site metadata in <code className="font-mono">app/layout.tsx</code>.</li>
        </ul>
      </section>
    </main>
  );
}
