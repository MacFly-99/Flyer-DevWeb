import Link from "next/link";

// Remplace la page 404 par défaut, qui utilise des styles inline bloqués par la CSP
export default function NotFound() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-3xl font-black">Page introuvable</h1>
      <Link href="/" className="text-accent underline">
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
