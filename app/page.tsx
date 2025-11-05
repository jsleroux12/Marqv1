import { redirect } from "next/navigation";

export default function HomePage() {
  // Rediriger vers la page de preview (sans DB)
  redirect("/preview");
}

