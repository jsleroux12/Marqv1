"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Users, Globe, BarChart3, MessageSquare, Package } from "lucide-react";
import { updateTenantAction } from "@/app/admin/actions";

type Tenant = {
  id: string;
  name: string;
  slug: string;
  domain: string | null;
};

export function SettingsTabs({ tenant }: { tenant: Tenant }) {
  const router = useRouter();
  const [name, setName] = useState(tenant.name);
  const [slug, setSlug] = useState(tenant.slug);
  const [domain, setDomain] = useState(tenant.domain || "");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    setIsSaving(true);
    setError(null);
    try {
      await updateTenantAction({
        name,
        slug,
        domain: domain.trim() || null,
      });
      router.refresh();
    } catch (error) {
      console.error(error);
      setError(error instanceof Error ? error.message : "Erreur lors de la sauvegarde");
    } finally {
      setIsSaving(false);
    }
  };
  return (
    <Tabs defaultValue="general" className="space-y-4">
      <TabsList className="flex w-full overflow-x-auto">
        <TabsTrigger value="general" className="flex-shrink-0">Général</TabsTrigger>
        <TabsTrigger value="theme" className="flex-shrink-0">Thème</TabsTrigger>
        <TabsTrigger value="seo" className="flex-shrink-0">SEO</TabsTrigger>
        <TabsTrigger value="modules" className="flex-shrink-0">Modules des Clients</TabsTrigger>
        <TabsTrigger value="sites" className="flex-shrink-0">Sites client</TabsTrigger>
        <TabsTrigger value="analytics" className="flex-shrink-0">Analytics</TabsTrigger>
        <TabsTrigger value="messages" className="flex-shrink-0">Messages</TabsTrigger>
      </TabsList>

      <TabsContent value="general" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Informations générales</CardTitle>
            <CardDescription>Paramètres de base de votre site</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div className="rounded-lg border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}
            <div>
              <Label htmlFor="name">Nom du site</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nom de votre site"
              />
            </div>

            <div>
              <Label htmlFor="slug">Slug (URL)</Label>
              <Input
                id="slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="slug-du-site"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Votre site : /{slug}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                ⚠️ La modification du slug peut affecter les URLs de vos pages
              </p>
            </div>

            <div>
              <Label htmlFor="domain">Domaine personnalisé</Label>
              <Input
                id="domain"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="votredomaine.com"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Entrez votre domaine personnalisé (sans http:// ou https://)
              </p>
            </div>

            <Button onClick={handleSave} disabled={isSaving}>
              {isSaving ? "Sauvegarde..." : "Sauvegarder les modifications"}
            </Button>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="theme" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Thème et design</CardTitle>
            <CardDescription>Personnalisez l'apparence de votre site</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Couleur principale</Label>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-10 w-10 rounded border bg-primary"></div>
                <Input
                  type="text"
                  placeholder="220 90% 56%"
                  className="flex-1"
                  readOnly
                />
              </div>
            </div>

            <div>
              <Label>Couleur secondaire</Label>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-10 w-10 rounded border bg-secondary"></div>
                <Input
                  type="text"
                  placeholder="280 70% 60%"
                  className="flex-1"
                  readOnly
                />
              </div>
            </div>

            <p className="text-sm text-muted-foreground">
              L'édition des thèmes sera disponible dans une prochaine version.
            </p>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="seo" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Référencement (SEO)</CardTitle>
            <CardDescription>Optimisez votre visibilité sur les moteurs de recherche</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="seo-title">Titre par défaut</Label>
              <Input id="seo-title" placeholder="Mon Site" readOnly />
            </div>

            <div>
              <Label htmlFor="seo-description">Description par défaut</Label>
              <Input
                id="seo-description"
                placeholder="Description de mon site"
                readOnly
              />
            </div>

            <p className="text-sm text-muted-foreground">
              Les paramètres SEO globaux seront disponibles dans une prochaine version.
            </p>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="modules" className="space-y-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Modules des Clients
                </CardTitle>
                <CardDescription>Gérez les modules disponibles pour vos clients</CardDescription>
              </div>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Ajouter un module
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">
                Aucun module client configuré. Ajoutez des modules pour personnaliser l'expérience de vos clients.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">Module E-commerce</h3>
                  <Badge variant="secondary">Actif</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Gestion des produits, panier et commandes
                </p>
              </div>
              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">Module Blog</h3>
                  <Badge variant="outline">Inactif</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Système de blog avec catégories et tags
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="sites" className="space-y-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Sites client
                </CardTitle>
                <CardDescription>Gérez les sites de vos clients</CardDescription>
              </div>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Nouveau site
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">
                Aucun site client configuré. Créez des sites pour vos clients.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <h3 className="font-semibold">Site Client 1</h3>
                  <p className="text-sm text-muted-foreground">client1.example.com</p>
                </div>
                <Badge variant="default">Actif</Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <h3 className="font-semibold">Site Client 2</h3>
                  <p className="text-sm text-muted-foreground">client2.example.com</p>
                </div>
                <Badge variant="secondary">En attente</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="analytics" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Analytics
            </CardTitle>
            <CardDescription>Suivez les performances et les statistiques de votre site</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border p-4">
                <div className="text-2xl font-bold">1,234</div>
                <div className="text-sm text-muted-foreground">Visiteurs aujourd'hui</div>
              </div>
              <div className="rounded-lg border p-4">
                <div className="text-2xl font-bold">5,678</div>
                <div className="text-sm text-muted-foreground">Vues ce mois</div>
              </div>
              <div className="rounded-lg border p-4">
                <div className="text-2xl font-bold">89%</div>
                <div className="text-sm text-muted-foreground">Taux de rebond</div>
              </div>
            </div>
            <div className="rounded-lg border p-4">
              <h3 className="font-semibold mb-2">Graphiques de performance</h3>
              <p className="text-sm text-muted-foreground">
                Les graphiques détaillés seront disponibles dans une prochaine version.
              </p>
            </div>
            <div>
              <Label htmlFor="analytics-code">Code de suivi (Google Analytics, etc.)</Label>
              <Input
                id="analytics-code"
                placeholder="UA-XXXXXXXXX-X ou G-XXXXXXXXXX"
                readOnly
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Intégration des codes de suivi analytics
              </p>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="messages" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Messages
            </CardTitle>
            <CardDescription>Gérez les messages et notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">Nouveau message</h3>
                    <Badge variant="default">Non lu</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    De: client@example.com - Il y a 2 heures
                  </p>
                  <p className="text-sm mt-1">
                    Bonjour, j'aimerais en savoir plus sur vos services...
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">Demande de support</h3>
                    <Badge variant="secondary">Lu</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    De: support@example.com - Il y a 1 jour
                  </p>
                  <p className="text-sm mt-1">
                    Besoin d'aide avec la configuration...
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-lg border p-4">
              <h3 className="font-semibold mb-2">Paramètres de notification</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="email-notifications" defaultChecked />
                  <Label htmlFor="email-notifications" className="cursor-pointer">
                    Notifications par email
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="sms-notifications" />
                  <Label htmlFor="sms-notifications" className="cursor-pointer">
                    Notifications par SMS
                  </Label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}

