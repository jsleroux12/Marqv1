"use client";

import { useState, useEffect } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Edit2, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { reorderBlocksAction, updateBlockAction } from "@/app/admin/actions";
import { Block } from "@prisma/client";
import { BlockMetadata } from "@/modules/registry-metadata";
import { getBlockDefinition } from "@/modules/registry";
import { useRouter } from "next/navigation";
import { LayoutBuilder } from "@/components/admin/layout-builder";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface LayoutTabProps {
  pages: Array<{ id: string; slug: string; title: string }>;
  blocksMetadata: BlockMetadata[];
  tenantSlug: string;
  availableModules?: string[];
}

interface BlockWithMetadata extends Block {
  metadata?: BlockMetadata;
}

function SortableBlockItem({
  block,
  metadata,
  onEdit,
}: {
  block: Block;
  metadata?: BlockMetadata;
  onEdit: (block: Block) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <Card className="flex items-center gap-3 p-3">
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground"
        >
          <GripVertical className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs font-mono">
              {block.type}
            </Badge>
            {metadata && (
              <span className="font-medium">{metadata.label}</span>
            )}
          </div>
          {metadata && (
            <p className="text-sm text-muted-foreground mt-1">
              {metadata.description}
            </p>
          )}
        </div>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => onEdit(block)}
          className="h-8 w-8"
        >
          <Edit2 className="h-4 w-4" />
        </Button>
      </Card>
    </div>
  );
}

export function LayoutTab({ 
  pages, 
  blocksMetadata, 
  tenantSlug,
  availableModules = [],
}: LayoutTabProps) {
  const router = useRouter();
  const [selectedPageId, setSelectedPageId] = useState<string>("");
  const [blocks, setBlocks] = useState<BlockWithMetadata[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editingBlock, setEditingBlock] = useState<Block | null>(null);
  const [blockData, setBlockData] = useState<Record<string, unknown>>({});

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Charger les blocs de la page sélectionnée
  useEffect(() => {
    if (!selectedPageId) {
      setBlocks([]);
      return;
    }

    setIsLoading(true);
    fetch(`/api/admin/pages/${selectedPageId}/blocks`)
      .then((res) => res.json())
      .then((data) => {
        // Enrichir les blocs avec les métadonnées
        const enrichedBlocks: BlockWithMetadata[] = data.blocks.map(
          (block: Block) => ({
            ...block,
            metadata: blocksMetadata.find((m) => m.type === block.type),
          })
        );
        setBlocks(enrichedBlocks);
      })
      .catch((error) => {
        console.error("Error loading blocks:", error);
        setBlocks([]);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [selectedPageId, blocksMetadata]);

  const handleDragEnd = async (event: any) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = blocks.findIndex((block) => block.id === active.id);
    const newIndex = blocks.findIndex((block) => block.id === over.id);

    const oldBlocks = [...blocks];
    const newBlocks = arrayMove(blocks, oldIndex, newIndex);
    setBlocks(newBlocks);

    // Sauvegarder l'ordre
    setIsSaving(true);
    try {
      await reorderBlocksAction(
        selectedPageId,
        newBlocks.map((block) => block.id)
      );
    } catch (error) {
      console.error("Error reordering blocks:", error);
      // Revenir à l'ordre précédent en cas d'erreur
      setBlocks(oldBlocks);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditBlock = (block: Block) => {
    setEditingBlock(block);
    setBlockData(block.data as Record<string, unknown>);
  };

  const handleSaveBlock = async () => {
    if (!editingBlock) return;

    setIsSaving(true);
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
      // Recharger les blocs pour avoir les données à jour
      if (selectedPageId) {
        const res = await fetch(`/api/admin/pages/${selectedPageId}/blocks`);
        const data = await res.json();
        const enrichedBlocks: BlockWithMetadata[] = data.blocks.map(
          (block: Block) => ({
            ...block,
            metadata: blocksMetadata.find((m) => m.type === block.type),
          })
        );
        setBlocks(enrichedBlocks);
      }
      router.refresh();
    } catch (error) {
      console.error("Error saving block:", error);
      alert("Erreur lors de la sauvegarde du bloc");
    } finally {
      setIsSaving(false);
    }
  };

  const selectedPage = pages.find((p) => p.id === selectedPageId);
  const blockDef = editingBlock ? getBlockDefinition(editingBlock.type, availableModules) : null;
  const EditorComponent = blockDef?.Editor;

  const [viewMode, setViewMode] = useState<"list" | "layout">("list");

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Organiser les blocs</h3>
            <p className="text-sm text-muted-foreground">
              Sélectionnez une page et réorganisez ses blocs par glisser-déposer
            </p>
          </div>
          {selectedPageId && blocks.length > 0 && (
            <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "list" | "layout")}>
              <TabsList>
                <TabsTrigger value="list">Liste</TabsTrigger>
                <TabsTrigger value="layout">Layout</TabsTrigger>
              </TabsList>
            </Tabs>
          )}
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 max-w-sm">
            <Select value={selectedPageId} onValueChange={setSelectedPageId}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez une page" />
              </SelectTrigger>
              <SelectContent>
                {pages.map((page) => (
                  <SelectItem key={page.id} value={page.id}>
                    /{page.slug} - {page.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {selectedPage && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const url = selectedPage.slug === "home" 
                  ? `/${tenantSlug}` 
                  : `/${tenantSlug}/${selectedPage.slug}`;
                window.open(url, "_blank");
              }}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Voir la page
            </Button>
          )}
          {isSaving && (
            <span className="text-sm text-muted-foreground">
              Sauvegarde en cours...
            </span>
          )}
        </div>

        {isLoading && (
          <div className="text-center py-8 text-muted-foreground">
            Chargement des blocs...
          </div>
        )}

        {!isLoading && selectedPageId && blocks.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <p className="text-muted-foreground">
                Aucun bloc sur cette page
              </p>
            </CardContent>
          </Card>
        )}

        {!isLoading && blocks.length > 0 && (
          <>
            {viewMode === "list" ? (
              <div className="space-y-3">
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={blocks.map((block) => block.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    {blocks.map((block) => (
                      <SortableBlockItem
                        key={block.id}
                        block={block}
                        metadata={block.metadata}
                        onEdit={handleEditBlock}
                      />
                    ))}
                  </SortableContext>
                </DndContext>
              </div>
            ) : (
              <LayoutBuilder
                blocks={blocks}
                blocksMetadata={blocksMetadata}
                tenantSlug={tenantSlug}
                pageSlug={selectedPage?.slug || ""}
                pageId={selectedPageId}
                availableModules={availableModules}
                onBlockEdit={handleEditBlock}
                onBlockAdded={async () => {
                  // Recharger les blocs après l'ajout
                  if (selectedPageId) {
                    const res = await fetch(`/api/admin/pages/${selectedPageId}/blocks`);
                    const data = await res.json();
                    const enrichedBlocks: BlockWithMetadata[] = data.blocks.map(
                      (block: Block) => ({
                        ...block,
                        metadata: blocksMetadata.find((m) => m.type === block.type),
                      })
                    );
                    setBlocks(enrichedBlocks);
                  }
                  router.refresh();
                }}
              />
            )}
          </>
        )}
      </div>

      {/* Dialog pour éditer un bloc */}
      <Dialog open={!!editingBlock} onOpenChange={() => setEditingBlock(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              Éditer {blockDef?.label || editingBlock?.type}
            </DialogTitle>
            <DialogDescription>
              Modifiez les données du bloc Hero pour la page {selectedPage?.slug ? `/${selectedPage.slug}` : ""}
            </DialogDescription>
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
                <Button onClick={handleSaveBlock} disabled={isSaving}>
                  {isSaving ? "Sauvegarde..." : "Sauvegarder"}
                </Button>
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

