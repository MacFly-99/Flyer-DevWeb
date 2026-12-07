"use client";

interface ShareToolbarProps {
  title: string;
  text: string;
}

export default function ShareToolbar({ title, text }: ShareToolbarProps) {
  // Fonction pour le partage (Mobile natif ou copie de lien sur PC)
  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      // Si le navigateur supporte le partage natif (surtout mobile)
      try {
        await navigator.share({ title, text, url });
      } catch (error) {
        console.log("Partage annulé", error);
      }
    } else {
      // Sinon (souvent sur PC), on copie le lien dans le presse-papiers
      try {
        await navigator.clipboard.writeText(url);
        alert("Lien du flyer copié dans le presse-papiers !");
      } catch {
        alert("Impossible de copier le lien.");
      }
    }
  };

  // Fonction pour lancer l'impression (PDF)
  const handlePrint = () => {
    window.print();
  };

  // Fonction pour envoyer par email
  const handleEmail = () => {
    const url = window.location.href;
    window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(text + "\n\n" + url)}`;
  };

  // Fonction pour partager sur LinkedIn / X
  const handleSocialShare = (platform: "linkedin" | "twitter") => {
    const url = encodeURIComponent(window.location.href);
    const textEncoded = encodeURIComponent(text);

    let shareUrl = "";
    if (platform === "linkedin") {
      shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
    } else if (platform === "twitter") {
      shareUrl = `https://twitter.com/intent/tweet?text=${textEncoded}&url=${url}`;
    }

    window.open(shareUrl, "_blank", "width=600,height=400");
  };

  return (
    <div className="fixed top-4 sm:top-8 z-50 flex items-center gap-2 bg-surface border border-border p-2 rounded-pill shadow-lg print:hidden">
      {/* Bouton PDF (Impression) */}
      <button
        onClick={handlePrint}
        className="px-4 py-2 bg-background border border-border text-foreground text-xs font-mono rounded-pill hover:border-accent hover:text-accent transition-colors flex items-center gap-2"
        title="Télécharger en PDF"
      >
        <span>↓</span> PDF
      </button>

      {/* Bouton Partage Global */}
      <button
        onClick={handleShare}
        className="px-4 py-2 bg-background border border-border text-foreground text-xs font-mono rounded-pill hover:border-accent-2 hover:text-accent-2 transition-colors flex items-center gap-2"
        title="Partager ou copier le lien"
      >
        <span>↗</span> Partager
      </button>

      {/* Bouton Email */}
      <button
        onClick={handleEmail}
        className="px-3 py-2 bg-background border border-border text-foreground text-xs font-mono rounded-pill hover:border-accent-2 hover:text-accent-2 transition-colors"
        title="Envoyer par email"
      >
        ✉
      </button>

      {/* Bouton LinkedIn */}
      <button
        onClick={() => handleSocialShare("linkedin")}
        className="px-3 py-2 bg-background border border-border text-foreground text-xs font-mono rounded-pill hover:border-[#0A66C2] hover:text-[#0A66C2] transition-colors"
        title="Partager sur LinkedIn"
      >
        in
      </button>

      {/* Bouton X / Twitter */}
      <button
        onClick={() => handleSocialShare("twitter")}
        className="px-3 py-2 bg-background border border-border text-foreground text-xs font-mono rounded-pill hover:border-white hover:text-white transition-colors"
        title="Partager sur X"
      >
        𝕏
      </button>
    </div>
  );
}
