import { getCurrentTenant, getTenantBySlug } from "@/lib/tenant";
import { getPublishedPageBySlug } from "@/lib/pages";
import { BlockRenderer } from "@/components/block-renderer";

export default async function TenantHomePage({ params }: { params: Promise<{ tenant: string }> }) {
  const { tenant: tenantSlug } = await params;
  

  // Le layout vérifie déjà le tenant, mais on le récupère ici pour l'utiliser
  // Essayer d'abord par slug, puis par headers (fallback)
  let tenant = await getTenantBySlug(tenantSlug);
  if (!tenant) {
    tenant = await getCurrentTenant();
  }

  if (!tenant) {
    // Si le layout n'a pas intercepté, on retourne une page d'erreur
    return (
      <div className="container-custom section-spacing text-center">
        <h1 className="text-4xl font-bold">Site non trouvé</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Le site que vous recherchez n&apos;existe pas.
        </p>
      </div>
    );
  }

  // Récupérer la page d'accueil
  const page = await getPublishedPageBySlug(tenant.id, "home");

  if (!page) {
    return (
      <div className="container-custom section-spacing text-center">
        <h1 className="text-4xl font-bold">Bienvenue sur {tenant.name}</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Cette page est en cours de construction.
        </p>
      </div>
    );
  }

  return (
    <main>
      {page.blocks.map((block) => (
        <BlockRenderer key={block.id} type={block.type} data={block.data} />
      ))}
    </main>
  );
}
