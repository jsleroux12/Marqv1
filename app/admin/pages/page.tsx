import { getCurrentTenant, getUserTenants } from "@/lib/tenant";
import { getTenantPages } from "@/lib/pages";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Plus } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { ViewPageButton } from "@/components/admin/view-page-button";
import { DeletePageButton } from "@/components/admin/delete-page-button";

export default async function PagesListPage() {
  // Utiliser la même logique que le layout pour récupérer le tenant
  let tenant = await getCurrentTenant();

  // Si pas de tenant dans les headers, chercher le tenant de l'utilisateur connecté
  if (!tenant) {
    const session = await getServerSession(authOptions);
    if (session?.user?.id) {
      const userTenants = await getUserTenants(session.user.id);
      if (userTenants.length > 0) {
        tenant = userTenants[0];
      }
    }
  }

  if (!tenant) {
    return <div>Aucun tenant trouvé</div>;
  }

  const pages = await getTenantPages(tenant.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Pages</h2>
          <p className="text-muted-foreground">Gérez les pages de votre site</p>
        </div>
        <Button asChild>
          <Link href="/admin/pages/new">
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle page
          </Link>
        </Button>
      </div>

      <div className="grid gap-4">
        {pages.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <p className="text-muted-foreground">Aucune page trouvée</p>
              <Button asChild className="mt-4">
                <Link href="/admin/pages/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Créer votre première page
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          pages.map((page) => (
            <Card key={page.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {page.title}
                      <Badge variant={page.status === "PUBLISHED" ? "default" : "secondary"}>
                        {page.status === "PUBLISHED" ? "Publié" : "Brouillon"}
                      </Badge>
                    </CardTitle>
                    <CardDescription>
                      /{page.slug} · Mis à jour le {formatDate(page.updatedAt)}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <ViewPageButton
                      tenantSlug={tenant.slug}
                      pageSlug={page.slug}
                      status={page.status}
                      page={page}
                    />
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/admin/pages/${page.id}`}>Éditer</Link>
                    </Button>
                    <DeletePageButton pageId={page.id} pageTitle={page.title} />
                  </div>
                </div>
              </CardHeader>
              {page.description && (
                <CardContent>
                  <p className="text-sm text-muted-foreground">{page.description}</p>
                </CardContent>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

