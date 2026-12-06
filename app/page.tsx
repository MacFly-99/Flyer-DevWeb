export default function Home() {
  return (
    <main className="min-h-dvh p-6 flex flex-col gap-6">
      <h1 className="text-3xl font-bold">
        Matteo <span className="text-accent">Ventura</span>
      </h1>

      <p className="text-muted font-mono text-sm">design system preview</p>

      {/* Zone de test de la police */}
      <section className="p-5 border rounded-card bg-surface">
        <h2 className="font-mono text-accent text-2xl">
          &lt;h2 className=&quot;font-mono&quot;&gt;
        </h2>
        <p className="font-mono text-foreground text-lg mt-2">
          $ npm run dev --mode=&quot;debug&quot;
        </p>
        <p className="font-mono text-muted text-sm mt-1">
          Ce texte doit être en Share Tech Mono
        </p>
      </section>
    </main>
  );
}
