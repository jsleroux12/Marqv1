import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-custom section-spacing">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="mb-4 text-6xl font-bold">404</h1>
        <h2 className="mb-4 text-2xl font-semibold">Page non trouvée</h2>
        <p className="mb-8 text-muted-foreground">
          La page que vous recherchez n'existe pas ou n'est plus disponible.
        </p>
        <div className="flex justify-center gap-4">
          <Button asChild>
            <Link href="/">Retour à l'accueil</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/login">Se connecter</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

