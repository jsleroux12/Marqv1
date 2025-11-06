"use client";

import { useState } from "react";
import { Page, Block, PageStatus } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2, ArrowUp, ArrowDown, Edit2, ExternalLink } from "lucide-react";
import { getAllAvailableBlocks, getBlockDefinition } from "@/modules/registry";
import {
  updatePageAction,
  deletePageAction,
  createBlockAction,
  updateBlockAction,
  deleteBlockAction,
} from "@/app/admin/actions";
import { useRouter } from "next/navigation";

type PageWithBlocks = Page & { blocks: Block[] };

export function PageEditor({ 
  page, 
  tenantSlug,
  availableModules = [],
}: { 
  page: PageWithBlocks; 
  tenantSlug: string;
  availableModules?: string[];
}) {
  const router = useRouter();
  const [title, setTitle] = useState(page.title);
  const [description, setDescription] = useState(page.description || "");
  const [status, setStatus] = useState<PageStatus>(page.status);
  const [isSaving, setIsSaving] = useState(false);
  const [editingBlock, setEditingBlock] = useState<Block | null>(null);
  const [blockData, setBlockData] = useState<Record<string, unknown>>({});
  
  // Récupérer l'URL publique personnalisée depuis seo
  const seo = page.seo as { publicUrl?: string } | null;
  const [publicUrl, setPublicUrl] = useState(seo?.publicUrl || "");

  const handleSaveMetadata = async () => {
    setIsSaving(true);
    try {
      const seoData = {
        ...seo,
        publicUrl: publicUrl.trim() || undefined,
      };
      await updatePageAction(page.id, { 
        title, 
        description, 
        status,
        seo: seoData,
      });
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la sauvegarde");
    }
    setIsSaving(false);
  };

  const handleDeletePage = async () => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cette page ?")) return;

    try {
      await deletePageAction(page.id);
      router.push("/admin/pages");
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la suppression");
    }
  };

  const handleAddBlock = async (type: string) => {
    const blockDef = getBlockDefinition(type, availableModules);
    if (!blockDef) return;

    try {
      await createBlockAction({
        pageId: page.id,
        type,
        data: blockDef.defaultData as Record<string, unknown>,
        order: page.blocks.length,
      });
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'ajout du bloc");
    }
  };

  const handleEditBlock = (block: Block) => {
    setEditingBlock(block);
    setBlockData(block.data as Record<string, unknown>);
  };

  const blockDef = editingBlock ? getBlockDefinition(editingBlock.type, availableModules) : null;
  const EditorComponent = blockDef?.Editor;

  const handleSaveBlock = async () => {
    if (!editingBlock) return;

    try {
      // Préserver le layout existant si présent
      const originalData = editingBlock.data as Record<string, unknown>;
      const originalLayout = originalData.layout as { zone?: string; order?: number } | undefined;
      
      // Fusionner les nouvelles données avec le layout existant
      const finalData = {
        ...blockData,
        ...(originalLayout && { layout: originalLayout }),
      };

      await updateBlockAction(editingBlock.id, { data: finalData });
      setEditingBlock(null);
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la sauvegarde du bloc");
    }
  };

  const handleDeleteBlock = async (blockId: string) => {
    if (!confirm("Supprimer ce bloc ?")) return;

    try {
      await deleteBlockAction(blockId);
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la suppression du bloc");
    }
  };

  const handleMoveBlock = async (blockId: string, direction: "up" | "down") => {
    const index = page.blocks.findIndex((b) => b.id === blockId);
    if (index === -1) return;

    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= page.blocks.length) return;

    const newOrder = [...page.blocks];
    [newOrder[index], newOrder[newIndex]] = [newOrder[newIndex], newOrder[index]];

    try {
      await Promise.all([
        updateBlockAction(newOrder[index].id, { order: index }),
        updateBlockAction(newOrder[newIndex].id, { order: newIndex }),
      ]);
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Erreur lors du déplacement");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Édition de page</h2>
          <p className="text-muted-foreground">/{page.slug}</p>
        </div>
        <div className="flex gap-2">
          <Badge variant={status === "PUBLISHED" ? "default" : "secondary"}>
            {status === "PUBLISHED" ? "Publié" : "Brouillon"}
          </Badge>
          {status === "PUBLISHED" && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                // Vérifier si une URL publique personnalisée est définie
                const seo = page.seo as { publicUrl?: string } | null;
                const customUrl = seo?.publicUrl?.trim();
                
                let url: string;
                if (customUrl) {
                  // Utiliser l'URL personnalisée (ajouter / si nécessaire)
                  url = customUrl.startsWith("/") ? customUrl : `/${customUrl}`;
                } else {
                  // Utiliser l'URL par défaut
                  url = page.slug === "home" 
                    ? `/${tenantSlug}` 
                    : `/${tenantSlug}/${page.slug}`;
                }
                
                window.open(url, "_blank");
              }}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Voir la page
            </Button>
          )}
          <Button variant="destructive" size="sm" onClick={handleDeletePage}>
            Supprimer la page
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Métadonnées</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="title">Titre</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
            />
          </div>

          <div>
            <Label htmlFor="status">Statut</Label>
            <Select value={status} onValueChange={(v) => setStatus(v as PageStatus)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="DRAFT">Brouillon</SelectItem>
                <SelectItem value="PUBLISHED">Publié</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="publicUrl">URL publique personnalisée (optionnel)</Label>
            <Input
              id="publicUrl"
              value={publicUrl}
              onChange={(e) => setPublicUrl(e.target.value)}
              placeholder={`/${tenantSlug}${page.slug === "home" ? "" : `/${page.slug}`}`}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Vous pouvez modifier toute l'URL, y compris la partie tenant. Exemple : /mon-site/{page.slug === "home" ? "" : page.slug}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Si vide, utilise l'URL par défaut : /{tenantSlug}{page.slug === "home" ? "" : `/${page.slug}`}
            </p>
          </div>

          <Button onClick={handleSaveMetadata} disabled={isSaving}>
            {isSaving ? "Sauvegarde..." : "Sauvegarder"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Blocs ({page.blocks.length})</CardTitle>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter un bloc
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Choisir un type de bloc</DialogTitle>
                  <DialogDescription>
                    Sélectionnez le type de contenu à ajouter
                  </DialogDescription>
                </DialogHeader>
                <div className="max-h-[60vh] overflow-y-auto">
                  {(() => {
                    const blocks = getAllAvailableBlocks(availableModules);
                    const categories = Array.from(new Set(blocks.map(b => b.category || "Autres"))).sort();
                    
                    return (
                      <Tabs defaultValue={categories[0]} className="w-full">
                        <TabsList className="flex w-full overflow-x-auto mb-4">
                          {categories.map((category) => (
                            <TabsTrigger key={category} value={category} className="flex-shrink-0">
                              {category}
                            </TabsTrigger>
                          ))}
                        </TabsList>
                        {categories.map((category) => (
                          <TabsContent key={category} value={category} className="mt-0">
                            <div className="grid grid-cols-2 gap-2">
                              {blocks
                                .filter((block) => (block.category || "Autres") === category)
                                .map((block) => (
                                  <Button
                                    key={block.type}
                                    variant="outline"
                                    className="h-auto flex-col items-start p-4"
                                    onClick={() => handleAddBlock(block.type)}
                                  >
                                    <div className="font-semibold">{block.label}</div>
                                    <div className="text-xs text-muted-foreground">
                                      {block.description}
                                    </div>
                                  </Button>
                                ))}
                            </div>
                          </TabsContent>
                        ))}
                      </Tabs>
                    );
                  })()}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {page.blocks.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">
              Aucun bloc. Ajoutez-en un pour commencer.
            </p>
          ) : (
            <div className="space-y-2">
              {page.blocks.map((block, index) => {
                const def = getBlockDefinition(block.type, availableModules);
                return (
                  <div
                    key={block.id}
                    className="flex items-center gap-2 rounded-lg border p-3"
                  >
                    <div className="flex-1">
                      <div className="font-medium">{def?.label || block.type}</div>
                      <div className="text-xs text-muted-foreground">
                        Bloc {index + 1}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleMoveBlock(block.id, "up")}
                        disabled={index === 0}
                      >
                        <ArrowUp className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleMoveBlock(block.id, "down")}
                        disabled={index === page.blocks.length - 1}
                      >
                        <ArrowDown className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleEditBlock(block)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDeleteBlock(block.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog pour éditer un bloc */}
      <Dialog open={!!editingBlock} onOpenChange={() => setEditingBlock(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              Éditer {blockDef?.label || editingBlock?.type}
            </DialogTitle>
          </DialogHeader>
          {EditorComponent && (
            <div>
              <EditorComponent 
                data={blockData} 
                onChange={(data) => {
                  // Fusionner les nouvelles données avec les données existantes pour préserver le layout
                  setBlockData({
                    ...blockData,
                    ...(data as Record<string, unknown>),
                  });
                }}
              />
              <div className="mt-4 flex gap-2">
                <Button onClick={handleSaveBlock}>Sauvegarder</Button>
                <Button variant="outline" onClick={() => setEditingBlock(null)}>
                  Annuler
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

