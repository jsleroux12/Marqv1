import { getCurrentTenant, getUserTenants } from "@/lib/tenant";
import { db } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FileText,
  Eye,
  Plus,
  Image,
  Square,
  Calendar,
  Clock,
  TrendingUp,
  Settings,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export default async function AdminDashboard() {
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

  // Récupérer les statistiques
  const [pageStats, blockStats, mediaStats, recentPages, blockTypeStats, recentMedia] =
    await Promise.all([
      // Statistiques des pages
      db.page.groupBy({
        by: ["status"],
        where: { tenantId: tenant.id },
        _count: true,
      }),
      // Nombre total de blocs
      db.block.count({
        where: { tenantId: tenant.id },
      }),
      // Nombre total de médias
      db.media.count({
        where: { tenantId: tenant.id },
      }),
      // Pages récentes (5 dernières modifiées)
      db.page.findMany({
        where: { tenantId: tenant.id },
        orderBy: { updatedAt: "desc" },
        take: 5,
        include: {
          blocks: {
            select: { id: true },
          },
        },
      }),
      // Statistiques par type de bloc
      db.block.groupBy({
        by: ["type"],
        where: { tenantId: tenant.id },
        _count: true,
      }),
      // Médias récents (5 derniers)
      db.media.findMany({
        where: { tenantId: tenant.id },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

  const totalPages = pageStats.reduce((acc, stat) => acc + stat._count, 0);
  const publishedPages = pageStats.find((s) => s.status === "PUBLISHED")?._count || 0;
  const draftPages = pageStats.find((s) => s.status === "DRAFT")?._count || 0;
  const totalBlocks = blockStats;
  const totalMedia = mediaStats;

  // Trier les statistiques de blocs par nombre décroissant
  const sortedBlockTypeStats = blockTypeStats
    .sort((a, b) => b._count - a._count)
    .slice(0, 5);

  // Calculer les pages publiées cette semaine
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const recentPublished = await db.page.count({
    where: {
      tenantId: tenant.id,
      status: "PUBLISHED",
      publishedAt: {
        gte: weekAgo,
      },
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          <p className="text-muted-foreground">
            Vue d'ensemble de votre site <strong>{tenant.name}</strong>
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href={`/${tenant.slug}`} target="_blank">
              <ExternalLink className="mr-2 h-4 w-4" />
              Voir le site
            </Link>
          </Button>
          <Button asChild>
            <Link href="/admin/pages/new">
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle page
            </Link>
          </Button>
        </div>
      </div>

      {/* Statistiques principales */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pages</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPages}</div>
            <p className="text-xs text-muted-foreground">
              {publishedPages} publiées, {draftPages} brouillons
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blocs</CardTitle>
            <Square className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBlocks}</div>
            <p className="text-xs text-muted-foreground">Sur toutes les pages</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Médias</CardTitle>
            <Image className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalMedia}</div>
            <p className="text-xs text-muted-foreground">Images et fichiers</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Activité</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recentPublished}</div>
            <p className="text-xs text-muted-foreground">Pages publiées cette semaine</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Pages récentes */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Pages récentes</CardTitle>
                <CardDescription>Dernières pages modifiées</CardDescription>
              </div>
              <Button asChild variant="ghost" size="sm">
                <Link href="/admin/pages">Voir tout</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {recentPages.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>Aucune page pour le moment</p>
                <Button asChild className="mt-4" size="sm">
                  <Link href="/admin/pages/new">
                    <Plus className="mr-2 h-4 w-4" />
                    Créer votre première page
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {recentPages.map((page) => (
                  <Link
                    key={page.id}
                    href={`/admin/pages/${page.id}`}
                    className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{page.title}</h4>
                        <Badge
                          variant={page.status === "PUBLISHED" ? "default" : "secondary"}
                        >
                          {page.status === "PUBLISHED" ? "Publié" : "Brouillon"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <FileText className="h-3 w-3" />
                          /{page.slug}
                        </span>
                        <span className="flex items-center gap-1">
                          <Square className="h-3 w-3" />
                          {page.blocks.length} bloc{page.blocks.length > 1 ? "s" : ""}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatDate(page.updatedAt)}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Actions rapides */}
        <Card>
          <CardHeader>
            <CardTitle>Actions rapides</CardTitle>
            <CardDescription>Gérez votre contenu rapidement</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button asChild className="w-full justify-start" variant="outline">
              <Link href="/admin/pages/new">
                <Plus className="mr-2 h-4 w-4" />
                Créer une nouvelle page
              </Link>
            </Button>
            <Button asChild className="w-full justify-start" variant="outline">
              <Link href="/admin/pages">
                <FileText className="mr-2 h-4 w-4" />
                Gérer toutes les pages
              </Link>
            </Button>
            <Button asChild className="w-full justify-start" variant="outline">
              <Link href="/admin/settings">
                <Settings className="mr-2 h-4 w-4" />
                Paramètres du site
              </Link>
            </Button>
            <Button asChild className="w-full justify-start" variant="outline">
              <Link href={`/${tenant.slug}`} target="_blank">
                <ExternalLink className="mr-2 h-4 w-4" />
                Voir le site public
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Statistiques par type de bloc */}
      {sortedBlockTypeStats.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Types de blocs utilisés</CardTitle>
            <CardDescription>Répartition des blocs par type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sortedBlockTypeStats.map((stat) => (
                <div key={stat.type} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Square className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium capitalize">{stat.type}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{
                          width: `${(stat._count / totalBlocks) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm font-semibold w-8 text-right">
                      {stat._count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Médias récents */}
      {recentMedia.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Médias récents</CardTitle>
            <CardDescription>Derniers fichiers uploadés</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-5">
              {recentMedia.map((media) => (
                <div
                  key={media.id}
                  className="aspect-square rounded-lg border overflow-hidden bg-muted"
                >
                  {media.mimeType?.startsWith("image/") ? (
                    <img
                      src={media.url}
                      alt={media.alt || ""}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FileText className="h-8 w-8 text-muted-foreground" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Informations du tenant */}
      <Card>
        <CardHeader>
          <CardTitle>Informations du site</CardTitle>
          <CardDescription>Détails de votre tenant</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Nom du site</p>
              <p className="text-lg font-semibold">{tenant.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Slug (URL)</p>
              <p className="text-lg font-semibold">/{tenant.slug}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Date de création</p>
              <p className="text-lg font-semibold">{formatDate(tenant.createdAt)}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Dernière mise à jour</p>
              <p className="text-lg font-semibold">{formatDate(tenant.updatedAt)}</p>
            </div>
            {tenant.domain && (
              <>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Domaine personnalisé</p>
                  <p className="text-lg font-semibold">{tenant.domain}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">URL publique</p>
                  <p className="text-lg font-semibold">
                    <a
                      href={`https://${tenant.domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {tenant.domain}
                    </a>
                  </p>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

