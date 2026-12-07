import { defaultFlyerData } from "@/lib/flyerData";
import ShareToolbar from "@/components/ShareToolbar";

export default function Home() {
  const { identity, skills, pricing, contact, hours } = defaultFlyerData;

  return (
    <main className="min-h-dvh bg-[#050505] flex flex-col items-center p-4 sm:p-8 pt-20 sm:pt-8 print:bg-background print:p-0 print:block">
      {/* La barre de partage (cachée à l'impression) */}
      <ShareToolbar
        title={`Flyer - ${identity.firstName} ${identity.lastName}`}
        text={identity.catchphrase}
      />

      {/* Le Flyer */}
      <div className="w-full max-w-2xl bg-background border border-border/50 shadow-2xl rounded-lg overflow-hidden relative flex flex-col print:border-none print:shadow-none print:max-w-none print:w-full print:h-screen print:rounded-none">
        {/* Effet de grille en fond */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20 print:hidden"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Contenu du Flyer */}
        <div className="relative z-10 p-6 sm:p-10 flex flex-col justify-between h-full print:p-8">
          <div className="flex flex-col gap-8">
            {/* EN-TÊTE */}
            <header className="flex flex-col gap-3 border-b border-border/50 pb-6">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                    {identity.firstName}{" "}
                    <span className="text-accent">{identity.lastName}</span>
                  </h1>
                  <p className="font-mono text-xs sm:text-sm text-accent-2 tracking-wider mt-1">
                    {"// "}
                    {identity.title.toLowerCase()}
                  </p>
                </div>
                <div className="hidden sm:flex flex-col items-end gap-1 opacity-50">
                  <div className="h-2 w-12 bg-accent-2/50 rounded-full" />
                  <div className="h-2 w-8 bg-accent/50 rounded-full" />
                  <div className="h-2 w-16 bg-muted/50 rounded-full" />
                </div>
              </div>

              <p className="text-sm sm:text-base text-foreground/80 leading-relaxed max-w-md">
                {identity.catchphrase}
              </p>
            </header>

            {/* CORPS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Compétences */}
              <section className="flex flex-col gap-4">
                <h2 className="font-mono text-accent text-xs tracking-widest uppercase">
                  {"// Skills"}
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-mono text-[10px] text-muted uppercase mb-1">
                      Frontend
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {skills.frontend.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 bg-surface border border-border rounded text-xs text-foreground/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] text-muted uppercase mb-1">
                      Backend
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {skills.backend.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 bg-surface border border-border rounded text-xs text-foreground/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] text-muted uppercase mb-1">
                      Outils
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {skills.tools.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 bg-surface border border-border rounded text-xs text-foreground/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Tarifs */}
              <section className="flex flex-col gap-4">
                <h2 className="font-mono text-accent text-xs tracking-widest uppercase">
                  {"// Prestations"}
                </h2>
                <div className="flex flex-col gap-3">
                  {pricing.map((offer) => (
                    <div
                      key={offer.service}
                      className={`p-3 rounded border ${offer.highlight ? "border-accent/50 bg-accent/5" : "border-border bg-surface/50"}`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-sm text-foreground">
                          {offer.service}
                        </h3>
                        <span className="text-accent-2 font-mono text-sm font-bold text-right ml-2">
                          {offer.price}
                        </span>
                      </div>
                      <p className="text-[11px] text-muted leading-tight">
                        {offer.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* PIED DE PAGE */}
          <footer className="mt-8 border-t border-border/50 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-mono text-[10px] text-muted uppercase mb-2">
                Contact
              </h3>
              <ul className="space-y-1.5 text-xs font-mono">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-foreground hover:text-accent transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-accent-2">$</span> {contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://${contact.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-accent transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-accent-2">$</span> {contact.github}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://${contact.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-accent transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-accent-2">$</span> {contact.website}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[10px] text-muted uppercase mb-2">
                Disponibilités
              </h3>
              <ul className="space-y-1.5 text-xs">
                {hours.map((slot, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center border-b border-border/30 pb-1 last:border-0"
                  >
                    <span className="text-foreground/70">{slot.day}</span>
                    <span className="font-mono text-accent">{slot.slots}</span>
                  </li>
                ))}
              </ul>
            </div>
          </footer>

          <div className="text-center pt-6">
            <p className="text-[9px] font-mono text-muted/50 uppercase tracking-widest">
              &copy; 2026 {identity.firstName} {identity.lastName} {"//"}
              Flyer_Digital_v1.0
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
