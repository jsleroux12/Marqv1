"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Tenant = {
  name: string;
  slug: string;
  domain: string | null;
};

export function SettingsTabs({ tenant }: { tenant: Tenant }) {
  return (
    <Tabs defaultValue="general" className="space-y-4">
      <TabsList>
        <TabsTrigger value="general">Général</TabsTrigger>
        <TabsTrigger value="theme">Thème</TabsTrigger>
        <TabsTrigger value="seo">SEO</TabsTrigger>
      </TabsList>

      <TabsContent value="general" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Informations générales</CardTitle>
            <CardDescription>Paramètres de base de votre site</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name">Nom du site</Label>
              <Input id="name" value={tenant.name} readOnly />
            </div>

            <div>
              <Label htmlFor="slug">Slug (URL)</Label>
              <Input id="slug" value={tenant.slug} readOnly />
              <p className="mt-1 text-xs text-muted-foreground">
                Votre site : /{tenant.slug}
              </p>
            </div>

            <div>
              <Label htmlFor="domain">Domaine personnalisé</Label>
              <Input
                id="domain"
                value={tenant.domain || ""}
                placeholder="votredomaine.com"
                readOnly
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Contactez l'administrateur pour configurer un domaine personnalisé
              </p>
            </div>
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
    </Tabs>
  );
}

