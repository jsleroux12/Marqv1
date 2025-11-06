import { getCurrentTenant, getTenantBySlug } from "@/lib/tenant";
import { getPublishedPageBySlug, getPageBySlug } from "@/lib/pages";
import { notFound } from "next/navigation";
import { PageLayout } from "@/components/page-layout";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Edit2 } from "lucide-react";

export default async function TenantPage({
  params,
}: {
  params: Promise<{ tenant: string; slug: string[] }>;
}) {
  const { tenant: tenantSlug, slug: slugParts } = await params;
  
  // Le layout vérifie déjà le tenant, mais on le récupère ici pour l'utiliser
  let tenant = await getTenantBySlug(tenantSlug);
  if (!tenant) {
    tenant = await getCurrentTenant();
  }

  if (!tenant) {
    notFound();
  }

  const slug = slugParts.join("/");
  
  // Vérifier si l'utilisateur est authentifié pour voir les brouillons
  const session = await getServerSession(authOptions);
  const isAuthenticated = !!session?.user;
  
  // Si authentifié, récupérer toutes les pages (publiées ou brouillons)
  // Sinon, seulement les pages publiées
  const page = isAuthenticated
    ? await getPageBySlug(tenant.id, slug)
    : await getPublishedPageBySlug(tenant.id, slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      {page.status === "DRAFT" && isAuthenticated && (
        <div className="bg-yellow-500/10 border-b border-yellow-500/20 py-2">
          <div className="container-custom flex items-center justify-center gap-2 flex-wrap">
            <Badge variant="outline" className="bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/50">
              Brouillon
            </Badge>
            <span className="text-sm text-muted-foreground">
              Cette page est en brouillon et n'est visible que pour les utilisateurs authentifiés
            </span>
            <Button asChild variant="outline" size="sm" className="ml-2">
              <Link href={`/admin/pages/${page.id}`}>
                <Edit2 className="mr-2 h-4 w-4" />
                Modifier les informations
              </Link>
            </Button>
          </div>
        </div>
      )}
      <PageLayout blocks={page.blocks} />
    </>
  );
}

