import { defaultFlyerData } from "@/lib/flyerData";
import QRCode from "react-qr-code";

export default function Home() {
  const { identity, expertises, pricing, contact, hours } = defaultFlyerData;

  return (
    // Le fond global. On enlève les marges excessives sur mobile.
    <main className="min-h-dvh bg-[#050505] flex flex-col items-center justify-center p-2 sm:p-8 print:bg-[#050505] print:p-0 print:block">
      {/* Le Flyer : on force une largeur max de type smartphone (max-w-md) pour garder le format */}
      <div
        className="w-full max-w-105 sm:max-w-md border border-accent/20 shadow-[0_0_50px_rgba(34,211,238,0.1)] rounded-2xl overflow-hidden relative flex flex-col print:border-none print:shadow-none print:max-w-none print:w-full print:h-screen print:rounded-none bg-cover bg-center bg-no-repeat bg-fixed"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 10, 15, 0.90), rgba(10, 10, 15, 0.98)), url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')`,
        }}
      >
        {/* Lueur d'arrière-plan */}
        <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen print:hidden">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 -right-20 w-96 h-96 bg-accent-2/20 rounded-full blur-[100px]" />
        </div>

        {/* Contenu du Flyer - Paddings réduits */}
        <div className="relative z-10 p-4 sm:p-6 flex flex-col gap-4 sm:gap-6 print:p-8">
          {/* EN-TÊTE - Marges réduites */}
          <header className="text-center flex flex-col gap-1 items-center">
            <div className="inline-block px-3 py-0.5 bg-surface-2/80 backdrop-blur-md border border-accent/30 rounded-full mb-1 shadow-glow">
              <p className="font-mono text-[10px] text-accent uppercase tracking-widest font-bold">
                🚀 Disponible pour de nouveaux projets
              </p>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight uppercase leading-none drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
              {identity.firstName} <br className="sm:hidden" />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-accent to-accent-2">
                {identity.lastName}
              </span>
            </h1>

            <p className="font-mono text-xs sm:text-sm text-foreground/80 mt-1 bg-background/50 px-3 py-0.5 rounded-md">
              {"// "}
              {identity.title}
            </p>
          </header>

          {/* QR CODE & ACCROCHE - En flex-row (côte à côte) même sur mobile */}
          <section className="flex flex-row items-center gap-3 sm:gap-6 bg-surface/40 backdrop-blur-md border border-border p-3 sm:p-6 rounded-xl sm:rounded-2xl print:bg-surface print:border-border">
            <div className="bg-white p-1.5 sm:p-3 rounded-lg sm:rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.2)] shrink-0 w-20 h-20 sm:w-32 sm:h-32 flex items-center justify-center">
              <QRCode
                value={contact.qrCodeUrl}
                size={120}
                style={{ height: "100%", width: "100%" }}
                fgColor="#050505"
              />
            </div>

            <div className="text-left flex-1">
              <h2 className="text-xs sm:text-lg font-bold text-foreground mb-1 leading-snug">
                Scannez pour concrétiser{" "}
                <span className="text-accent">vos projets</span> ou{" "}
                <span className="text-accent">vos rêves</span>.
              </h2>
              <p className="text-[10px] sm:text-sm font-bold text-foreground/90 leading-tight">
                Je transforme vos <span className="text-accent">idées</span> en
                applications web <span className="text-accent-2">modernes</span>
                , <span className="text-accent-2">performantes</span> et{" "}
                <span className="text-accent-2">sécurisées</span>.
              </p>
            </div>
          </section>

          {/* CORPS : Prestations & Expertises - En 2 colonnes sur mobile aussi ! */}
          <div className="grid grid-cols-2 gap-3 sm:gap-8 items-start">
            {/* Prestations */}
            <section className="flex flex-col gap-2">
              <div className="flex items-center gap-1 border-b border-border/50 pb-1">
                <span className="text-sm sm:text-xl">🛠️</span>
                <h2 className="font-bold text-[10px] sm:text-lg text-foreground uppercase tracking-wide">
                  Mes Offres
                </h2>
              </div>

              <div className="flex flex-col gap-1.5">
                {pricing.map((offer) => (
                  <div
                    key={offer.service}
                    className={`relative flex items-center p-1.5 sm:p-3 rounded-lg sm:rounded-xl border ${
                      offer.highlight
                        ? "border-accent/50 bg-accent/10 shadow-[0_0_15px_rgba(34,211,238,0.15)]"
                        : "border-border bg-surface/30"
                    }`}
                  >
                    <span className="text-accent mr-1.5 text-xs sm:text-lg">
                      ✅
                    </span>
                    <h3 className="font-bold text-[10px] sm:text-base text-foreground leading-tight">
                      {offer.service}
                    </h3>
                  </div>
                ))}

                {/* Phrase d'accroche Prix */}
                <div className="mt-1 bg-accent-2/10 border border-accent-2/30 p-1.5 sm:p-3 rounded-lg text-center shadow-[0_0_15px_rgba(255,155,66,0.15)]">
                  <p className="text-accent-2 font-black text-[9px] sm:text-xs uppercase tracking-wide leading-tight drop-shadow-[0_0_5px_rgba(255,155,66,0.5)]">
                    💥 Prix défiant toute concurrence ! <br />
                    <span className="text-foreground/90 font-bold text-[8px] sm:text-[11px]">
                      Impossible de trouver mieux sur le marché.
                    </span>
                  </p>
                </div>
              </div>
            </section>

            {/* Expertises */}
            <section className="flex flex-col gap-2">
              <div className="flex items-center gap-1 border-b border-border/50 pb-1">
                <span className="text-sm sm:text-xl">🎯</span>
                <h2 className="font-bold text-[10px] sm:text-lg text-foreground uppercase tracking-wide">
                  Engagements
                </h2>
              </div>

              <ul className="flex flex-col gap-1.5">
                {expertises.map((expertise) => (
                  <li
                    key={expertise}
                    className="flex items-start gap-1 text-[9px] sm:text-sm text-foreground/90 bg-surface/40 p-1.5 sm:p-3 rounded-md sm:rounded-lg border border-transparent"
                  >
                    <span className="text-accent font-mono font-bold">
                      &gt;
                    </span>
                    <span className="leading-tight">{expertise}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* SECTION CONTACT & HORAIRES - Footer compact */}
          <footer className="mt-1 flex flex-col gap-2 sm:gap-4">
            {/* Bandeau de réassurance */}
            <div className="bg-accent/10 border border-accent/30 rounded-lg p-2 text-center">
              <p className="text-accent font-bold uppercase tracking-wider text-[9px] sm:text-sm flex items-center justify-center gap-1">
                <span>⏱️</span> Réponse garantie sous 24h
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-6 bg-surface/50 backdrop-blur-md p-2 sm:p-6 rounded-xl border border-border">
              {/* Contact Direct */}
              <div>
                <h3 className="font-mono text-[8px] sm:text-[10px] text-accent uppercase mb-1 tracking-widest">
                  Contact Direct
                </h3>
                <ul className="space-y-1 text-[9px] sm:text-sm font-mono">
                  <li>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-foreground hover:text-accent transition-colors flex items-center gap-1 bg-background/50 p-1.5 rounded border border-border hover:border-accent"
                    >
                      <span className="text-accent-2 text-xs sm:text-lg shrink-0">
                        ✉
                      </span>
                      <span className="truncate">{contact.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`https://${contact.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-accent transition-colors flex items-center gap-1 bg-background/50 p-1.5 rounded border border-border hover:border-[#E1306C]"
                    >
                      <span className="text-[#E1306C] text-xs sm:text-lg shrink-0">
                        📸
                      </span>
                      <span className="truncate">Instagram</span>
                    </a>
                  </li>
                </ul>
              </div>

              {/* Horaires */}
              <div>
                <h3 className="font-mono text-[8px] sm:text-[10px] text-accent uppercase mb-1 tracking-widest">
                  Disponibilités
                </h3>
                <ul className="space-y-1 text-[9px] sm:text-sm">
                  {hours.map((slot, index) => (
                    <li
                      key={index}
                      className="flex justify-between items-center border-b border-border/30 pb-0.5 last:border-0"
                    >
                      <span className="text-foreground/80">{slot.day}</span>
                      <span className="font-mono text-accent font-bold bg-accent/10 px-1 py-0.5 rounded text-[8px] sm:text-xs">
                        {slot.slots}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}
