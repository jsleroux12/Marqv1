import { blockRegistry, getBlockDefinition } from "@/modules/registry";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BlockEditor } from "@/components/admin/block-detail-editor";
import { BlockPreview } from "@/components/admin/block-preview";

export default async function BlockDetailPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const block = getBlockDefinition(type);

  if (!block) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/admin/blocks">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour
            </Link>
          </Button>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{block.label}</h2>
            <p className="text-muted-foreground">Gérez les propriétés de ce module de bloc</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Informations du module</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Type</label>
              <div className="mt-1">
                <code className="rounded bg-muted px-2 py-1 text-sm font-mono">{block.type}</code>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Label</label>
              <div className="mt-1 text-sm">{block.label}</div>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Description</label>
              <div className="mt-1 text-sm">{block.description}</div>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Icône</label>
              <div className="mt-1">
                <Badge variant="outline">{block.icon}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Données par défaut</CardTitle>
            <CardDescription>
              Ces données sont utilisées lors de la création d&apos;un nouveau bloc de ce type
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BlockEditor blockType={block.type} defaultData={block.defaultData} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Aperçu du module</CardTitle>
          <CardDescription>
            Aperçu du rendu public de ce module avec les données par défaut
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border bg-background p-6">
            <BlockPreview blockType={block.type} data={block.defaultData} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

