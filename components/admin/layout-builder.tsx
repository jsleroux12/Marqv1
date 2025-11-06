"use client";

import { useState, useEffect } from "react";
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
} from "@dnd-kit/core";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Edit2, Eye, Plus, ArrowUp, ArrowDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { updateBlockAction, createBlockAction } from "@/app/admin/actions";
import { Block } from "@prisma/client";
import { BlockMetadata } from "@/modules/registry-metadata";
import { useRouter } from "next/navigation";
import { getAllAvailableBlocks } from "@/modules/registry";

interface LayoutBuilderProps {
  blocks: Block[];
  blocksMetadata: BlockMetadata[];
  tenantSlug: string;
  pageSlug: string;
  pageId: string;
  availableModules?: string[];
  onBlockEdit: (block: Block) => void;
  onBlockAdded?: () => void;
}

interface BlockWithMetadata extends Block {
  metadata?: BlockMetadata;
  layout?: {
    zone: string;
    order: number;
  };
}

type LayoutZone = 
  | "header-1" | "header-2" | "header-3" | "header-4" | "header-5" | "header-6"
  | "left" | "main" | "right" | "footer";

interface ZoneBlocks {
  "header-1": BlockWithMetadata[];
  "header-2": BlockWithMetadata[];
  "header-3": BlockWithMetadata[];
  "header-4": BlockWithMetadata[];
  "header-5": BlockWithMetadata[];
  "header-6": BlockWithMetadata[];
  left: BlockWithMetadata[];
  main: BlockWithMetadata[];
  right: BlockWithMetadata[];
  footer: BlockWithMetadata[];
}

function DroppableZone({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  });

  return (
    <div
      ref={setNodeRef}
      className={`min-h-[120px] rounded-lg border-2 border-dashed p-4 transition-all ${
        isOver 
          ? "border-primary bg-primary/20 scale-[1.02] shadow-lg" 
          : "border-muted bg-muted/30 hover:border-muted-foreground/50"
      } ${className}`}
    >
      <div className={`mb-3 text-xs font-semibold uppercase transition-colors ${
        isOver ? "text-primary font-bold" : "text-muted-foreground"
      }`}>
        {title} {isOver && "← Déposer ici"}
      </div>
      <div className="space-y-2">{children}</div>
      {!children && (
        <div className="text-center text-muted-foreground text-xs py-4">
          Glissez un bloc ici
        </div>
      )}
    </div>
  );
}

function DraggableBlockItem({
  block,
  metadata,
  onEdit,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
}: {
  block: BlockWithMetadata;
  metadata?: BlockMetadata;
  onEdit: (block: Block) => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({
      id: block.id,
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <Card className="group relative cursor-move hover:shadow-md transition-shadow">
        <div
          {...attributes}
          {...listeners}
          className="absolute left-2 top-2 cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground z-10"
        >
          <GripVertical className="h-5 w-5" />
        </div>
        <CardContent className="p-3 pl-10">
          <div className="flex items-center justify-between">
            <div 
              {...attributes}
              {...listeners}
              className="flex-1 cursor-grab active:cursor-grabbing"
            >
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs font-mono">
                  {block.type}
                </Badge>
                {metadata && (
                  <span className="text-sm font-medium">{metadata.label}</span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1">
              {onMoveUp && (
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={(e) => {
                    e.stopPropagation();
                    onMoveUp();
                  }}
                  disabled={!canMoveUp}
                  title="Monter"
                >
                  <ArrowUp className="h-3 w-3" />
                </Button>
              )}
              {onMoveDown && (
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={(e) => {
                    e.stopPropagation();
                    onMoveDown();
                  }}
                  disabled={!canMoveDown}
                  title="Descendre"
                >
                  <ArrowDown className="h-3 w-3" />
                </Button>
              )}
              <Button
                size="icon"
                variant="ghost"
                className="h-6 w-6"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(block);
                }}
                title="Éditer"
              >
                <Edit2 className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function LayoutBuilder({
  blocks,
  blocksMetadata,
  tenantSlug,
  pageSlug,
  pageId,
  availableModules = [],
  onBlockEdit,
  onBlockAdded,
}: LayoutBuilderProps) {
  const router = useRouter();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [zoneBlocks, setZoneBlocks] = useState<ZoneBlocks>({
    "header-1": [],
    "header-2": [],
    "header-3": [],
    "header-4": [],
    "header-5": [],
    "header-6": [],
    left: [],
    main: [],
    right: [],
    footer: [],
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor)
  );

  // Organiser les blocs par zone au chargement
  useEffect(() => {
    const enrichedBlocks: BlockWithMetadata[] = blocks.map((block) => {
      const data = block.data as Record<string, unknown>;
      const layout = data.layout as { zone?: string; order?: number } | undefined;
      return {
        ...block,
        metadata: blocksMetadata.find((m) => m.type === block.type),
        layout: layout
          ? {
              zone: layout.zone || "main",
              order: layout.order || block.order,
            }
          : { zone: "main", order: block.order },
      };
    });

    const organized: ZoneBlocks = {
      "header-1": [],
      "header-2": [],
      "header-3": [],
      "header-4": [],
      "header-5": [],
      "header-6": [],
      left: [],
      main: [],
      right: [],
      footer: [],
    };

    enrichedBlocks.forEach((block) => {
      const zone = (block.layout?.zone || "main") as LayoutZone;
      // Gérer la rétrocompatibilité : "header" devient "header-1"
      const finalZone = zone === "header" ? "header-1" : zone;
      if (organized[finalZone as LayoutZone]) {
        organized[finalZone as LayoutZone].push({
          ...block,
          layout: { ...block.layout!, zone: finalZone },
        });
      }
    });

    // Trier par order dans chaque zone
    Object.keys(organized).forEach((zone) => {
      organized[zone as LayoutZone].sort(
        (a, b) => (a.layout?.order || 0) - (b.layout?.order || 0)
      );
    });

    setZoneBlocks(organized);
  }, [blocks, blocksMetadata]);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const blockId = active.id as string;
    const overId = over.id as string;

    // Vérifier si on drop sur une zone ou sur un bloc
    const validZones = [
      "header-1", "header-2", "header-3", "header-4", "header-5", "header-6",
      "left", "main", "right", "footer"
    ];
    
    // Trouver le bloc déplacé et sa zone source
    let movedBlock: BlockWithMetadata | undefined;
    let sourceZone: LayoutZone | undefined;

    Object.keys(zoneBlocks).forEach((zone) => {
      const block = zoneBlocks[zone as LayoutZone].find((b) => b.id === blockId);
      if (block) {
        movedBlock = block;
        sourceZone = zone as LayoutZone;
      }
    });

    if (!movedBlock || !sourceZone) return;

    // Si on drop sur un bloc (pas une zone), on réordonne dans la même zone
    const isDroppingOnBlock = !validZones.includes(overId);
    if (isDroppingOnBlock) {
      // Trouver la zone du bloc cible
      let targetBlockZone: LayoutZone | undefined;
      Object.keys(zoneBlocks).forEach((zone) => {
        const block = zoneBlocks[zone as LayoutZone].find((b) => b.id === overId);
        if (block) {
          targetBlockZone = zone as LayoutZone;
        }
      });

      if (targetBlockZone && targetBlockZone === sourceZone) {
        // Réordonner dans la même zone
        const currentBlocks = zoneBlocks[sourceZone];
        const oldIndex = currentBlocks.findIndex((b) => b.id === blockId);
        const newIndex = currentBlocks.findIndex((b) => b.id === overId);
        
        if (oldIndex !== newIndex && oldIndex !== -1 && newIndex !== -1) {
          const reorderedBlocks = arrayMove(currentBlocks, oldIndex, newIndex);
          
          // Mettre à jour l'état local
          const newZoneBlocks = { ...zoneBlocks };
          newZoneBlocks[sourceZone] = reorderedBlocks.map((block, index) => ({
            ...block,
            layout: { ...block.layout!, order: index },
          }));
          setZoneBlocks(newZoneBlocks);

          // Sauvegarder les nouveaux ordres
          try {
            await Promise.all(
              reorderedBlocks.map((block, index) => {
                const blockData = {
                  ...(block.data as Record<string, unknown>),
                  layout: {
                    zone: sourceZone,
                    order: index,
                  },
                };
                return updateBlockAction(block.id, { data: blockData });
              })
            );
            router.refresh();
          } catch (error) {
            console.error("Error reordering blocks:", error);
            setZoneBlocks(zoneBlocks);
            alert("Erreur lors du réordonnement. Veuillez réessayer.");
          }
        }
      }
      return;
    }

    // Si on drop sur une zone, déplacer le bloc vers cette zone
    const targetZone = overId as LayoutZone;
    if (!validZones.includes(targetZone)) {
      return;
    }

    // Créer une copie de l'état pour éviter les mutations
    const newZoneBlocks = { ...zoneBlocks };
    
    // Retirer le bloc de sa zone source
    newZoneBlocks[sourceZone!] = newZoneBlocks[sourceZone!].filter(
      (b) => b.id !== blockId
    );

    // Recalculer l'ordre dans la zone source
    newZoneBlocks[sourceZone!] = newZoneBlocks[sourceZone!].map((block, index) => ({
      ...block,
      layout: { ...block.layout!, order: index },
    }));

    // Ajouter le bloc à la zone cible avec le nouvel ordre
    const newOrder = newZoneBlocks[targetZone as LayoutZone].length;
    newZoneBlocks[targetZone as LayoutZone] = [
      ...newZoneBlocks[targetZone as LayoutZone],
      {
        ...movedBlock,
        layout: { zone: targetZone as LayoutZone, order: newOrder },
      },
    ];

    // Mettre à jour l'état local immédiatement pour un feedback visuel
    setZoneBlocks(newZoneBlocks);

    // Sauvegarder dans la base de données
    try {
      // Sauvegarder le bloc déplacé
      const updatedData = {
        ...(movedBlock.data as Record<string, unknown>),
        layout: {
          zone: targetZone,
          order: newOrder,
        },
      };

      await updateBlockAction(movedBlock.id, {
        data: updatedData,
      });

      // Sauvegarder les ordres mis à jour dans la zone source
      await Promise.all(
        newZoneBlocks[sourceZone!].map((block, index) => {
          const blockData = {
            ...(block.data as Record<string, unknown>),
            layout: {
              zone: sourceZone,
              order: index,
            },
          };
          return updateBlockAction(block.id, { data: blockData });
        })
      );

      router.refresh();
    } catch (error) {
      console.error("Error saving block position:", error);
      // Revenir à l'état précédent en cas d'erreur
      setZoneBlocks(zoneBlocks);
      alert("Erreur lors de la sauvegarde. Veuillez réessayer.");
    }
  };

  const activeBlock = activeId
    ? blocks.find((b) => b.id === activeId)
    : null;

  const [showAddDialog, setShowAddDialog] = useState(false);
  const [selectedZone, setSelectedZone] = useState<LayoutZone>("main");

  const handleAddBlock = async (type: string) => {
    try {
      const availableBlocks = getAllAvailableBlocks(availableModules);
      const blockDef = availableBlocks.find((b) => b.type === type);
      
      if (!blockDef) return;

      const currentBlocksInZone = zoneBlocks[selectedZone] || [];
      const newOrder = currentBlocksInZone.length;

      await createBlockAction({
        pageId,
        type,
        data: {
          ...(blockDef.defaultData as Record<string, unknown>),
          layout: {
            zone: selectedZone,
            order: newOrder,
          },
        },
        order: blocks.length,
      });

      setShowAddDialog(false);
      if (onBlockAdded) {
        onBlockAdded();
      } else {
        router.refresh();
      }
    } catch (error) {
      console.error("Error adding block:", error);
      alert("Erreur lors de l'ajout du bloc");
    }
  };

  const handleMoveBlockInZone = async (blockId: string, zone: LayoutZone, direction: "up" | "down") => {
    const currentBlocks = zoneBlocks[zone];
    const index = currentBlocks.findIndex((b) => b.id === blockId);
    
    if (index === -1) return;
    
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= currentBlocks.length) return;

    const reorderedBlocks = arrayMove(currentBlocks, index, newIndex);
    
    // Mettre à jour l'état local
    const newZoneBlocks = { ...zoneBlocks };
    newZoneBlocks[zone] = reorderedBlocks.map((block, idx) => ({
      ...block,
      layout: { ...block.layout!, order: idx },
    }));
    setZoneBlocks(newZoneBlocks);

    // Sauvegarder les nouveaux ordres
    try {
      await Promise.all(
        reorderedBlocks.map((block, idx) => {
          const blockData = {
            ...(block.data as Record<string, unknown>),
            layout: {
              zone,
              order: idx,
            },
          };
          return updateBlockAction(block.id, { data: blockData });
        })
      );
      router.refresh();
    } catch (error) {
      console.error("Error reordering blocks:", error);
      setZoneBlocks(zoneBlocks);
      alert("Erreur lors du réordonnement. Veuillez réessayer.");
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="layout" className="w-full">
        <TabsList>
          <TabsTrigger value="layout">Layout</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>

        <TabsContent value="layout" className="space-y-4 mt-4">
          <div className="mb-4 flex items-center justify-between">
            <div className="rounded-lg border bg-muted/50 p-3 text-sm text-muted-foreground flex-1 mr-4">
              <p className="font-semibold mb-1">💡 Comment utiliser :</p>
              <p>Cliquez et maintenez sur un bloc (icône ☰ à gauche), puis glissez-le vers la zone souhaitée.</p>
            </div>
            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter un bloc
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Ajouter un bloc</DialogTitle>
                  <DialogDescription>
                    Choisissez le type de bloc et la zone où l'ajouter
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Zone de destination
                    </label>
                    <Select
                      value={selectedZone}
                      onValueChange={(value) => setSelectedZone(value as LayoutZone)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="header-1">Header 1</SelectItem>
                        <SelectItem value="header-2">Header 2</SelectItem>
                        <SelectItem value="header-3">Header 3</SelectItem>
                        <SelectItem value="header-4">Header 4</SelectItem>
                        <SelectItem value="header-5">Header 5</SelectItem>
                        <SelectItem value="header-6">Header 6</SelectItem>
                        <SelectItem value="left">Gauche</SelectItem>
                        <SelectItem value="main">Centre</SelectItem>
                        <SelectItem value="right">Droite</SelectItem>
                        <SelectItem value="footer">Footer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Type de bloc
                    </label>
                    <div className="max-h-[50vh] overflow-y-auto">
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
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <div className="grid gap-4">
              {/* Header avec 6 colonnes */}
              <div className="grid grid-cols-6 gap-2">
                <DroppableZone id="header-1" title="Header 1" className="min-h-[100px]">
                  <SortableContext
                    items={zoneBlocks["header-1"].map((b) => b.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    {zoneBlocks["header-1"].map((block, index) => (
                      <DraggableBlockItem
                        key={block.id}
                        block={block}
                        metadata={block.metadata}
                        onEdit={onBlockEdit}
                        onMoveUp={() => handleMoveBlockInZone(block.id, "header-1", "up")}
                        onMoveDown={() => handleMoveBlockInZone(block.id, "header-1", "down")}
                        canMoveUp={index > 0}
                        canMoveDown={index < zoneBlocks["header-1"].length - 1}
                      />
                    ))}
                  </SortableContext>
                </DroppableZone>
                <DroppableZone id="header-2" title="Header 2" className="min-h-[100px]">
                  <SortableContext
                    items={zoneBlocks["header-2"].map((b) => b.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    {zoneBlocks["header-2"].map((block, index) => (
                      <DraggableBlockItem
                        key={block.id}
                        block={block}
                        metadata={block.metadata}
                        onEdit={onBlockEdit}
                        onMoveUp={() => handleMoveBlockInZone(block.id, "header-2", "up")}
                        onMoveDown={() => handleMoveBlockInZone(block.id, "header-2", "down")}
                        canMoveUp={index > 0}
                        canMoveDown={index < zoneBlocks["header-2"].length - 1}
                      />
                    ))}
                  </SortableContext>
                </DroppableZone>
                <DroppableZone id="header-3" title="Header 3" className="min-h-[100px]">
                  <SortableContext
                    items={zoneBlocks["header-3"].map((b) => b.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    {zoneBlocks["header-3"].map((block, index) => (
                      <DraggableBlockItem
                        key={block.id}
                        block={block}
                        metadata={block.metadata}
                        onEdit={onBlockEdit}
                        onMoveUp={() => handleMoveBlockInZone(block.id, "header-3", "up")}
                        onMoveDown={() => handleMoveBlockInZone(block.id, "header-3", "down")}
                        canMoveUp={index > 0}
                        canMoveDown={index < zoneBlocks["header-3"].length - 1}
                      />
                    ))}
                  </SortableContext>
                </DroppableZone>
                <DroppableZone id="header-4" title="Header 4" className="min-h-[100px]">
                  <SortableContext
                    items={zoneBlocks["header-4"].map((b) => b.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    {zoneBlocks["header-4"].map((block, index) => (
                      <DraggableBlockItem
                        key={block.id}
                        block={block}
                        metadata={block.metadata}
                        onEdit={onBlockEdit}
                        onMoveUp={() => handleMoveBlockInZone(block.id, "header-4", "up")}
                        onMoveDown={() => handleMoveBlockInZone(block.id, "header-4", "down")}
                        canMoveUp={index > 0}
                        canMoveDown={index < zoneBlocks["header-4"].length - 1}
                      />
                    ))}
                  </SortableContext>
                </DroppableZone>
                <DroppableZone id="header-5" title="Header 5" className="min-h-[100px]">
                  <SortableContext
                    items={zoneBlocks["header-5"].map((b) => b.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    {zoneBlocks["header-5"].map((block, index) => (
                      <DraggableBlockItem
                        key={block.id}
                        block={block}
                        metadata={block.metadata}
                        onEdit={onBlockEdit}
                        onMoveUp={() => handleMoveBlockInZone(block.id, "header-5", "up")}
                        onMoveDown={() => handleMoveBlockInZone(block.id, "header-5", "down")}
                        canMoveUp={index > 0}
                        canMoveDown={index < zoneBlocks["header-5"].length - 1}
                      />
                    ))}
                  </SortableContext>
                </DroppableZone>
                <DroppableZone id="header-6" title="Header 6" className="min-h-[100px]">
                  <SortableContext
                    items={zoneBlocks["header-6"].map((b) => b.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    {zoneBlocks["header-6"].map((block, index) => (
                      <DraggableBlockItem
                        key={block.id}
                        block={block}
                        metadata={block.metadata}
                        onEdit={onBlockEdit}
                        onMoveUp={() => handleMoveBlockInZone(block.id, "header-6", "up")}
                        onMoveDown={() => handleMoveBlockInZone(block.id, "header-6", "down")}
                        canMoveUp={index > 0}
                        canMoveDown={index < zoneBlocks["header-6"].length - 1}
                      />
                    ))}
                  </SortableContext>
                </DroppableZone>
              </div>

              {/* Main content area */}
              <div className="grid grid-cols-12 gap-4">
                {/* Left Sidebar */}
                <div className="col-span-3">
                  <DroppableZone id="left" title="Gauche">
                    <SortableContext
                      items={zoneBlocks.left.map((b) => b.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      {zoneBlocks.left.map((block, index) => (
                        <DraggableBlockItem
                          key={block.id}
                          block={block}
                          metadata={block.metadata}
                          onEdit={onBlockEdit}
                          onMoveUp={() => handleMoveBlockInZone(block.id, "left", "up")}
                          onMoveDown={() => handleMoveBlockInZone(block.id, "left", "down")}
                          canMoveUp={index > 0}
                          canMoveDown={index < zoneBlocks.left.length - 1}
                        />
                      ))}
                    </SortableContext>
                  </DroppableZone>
                </div>

                {/* Main Content */}
                <div className="col-span-6">
                  <DroppableZone id="main" title="Centre (Principal)">
                    <SortableContext
                      items={zoneBlocks.main.map((b) => b.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      {zoneBlocks.main.map((block, index) => (
                        <DraggableBlockItem
                          key={block.id}
                          block={block}
                          metadata={block.metadata}
                          onEdit={onBlockEdit}
                          onMoveUp={() => handleMoveBlockInZone(block.id, "main", "up")}
                          onMoveDown={() => handleMoveBlockInZone(block.id, "main", "down")}
                          canMoveUp={index > 0}
                          canMoveDown={index < zoneBlocks.main.length - 1}
                        />
                      ))}
                    </SortableContext>
                  </DroppableZone>
                </div>

                {/* Right Sidebar */}
                <div className="col-span-3">
                  <DroppableZone id="right" title="Droite">
                    <SortableContext
                      items={zoneBlocks.right.map((b) => b.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      {zoneBlocks.right.map((block, index) => (
                        <DraggableBlockItem
                          key={block.id}
                          block={block}
                          metadata={block.metadata}
                          onEdit={onBlockEdit}
                          onMoveUp={() => handleMoveBlockInZone(block.id, "right", "up")}
                          onMoveDown={() => handleMoveBlockInZone(block.id, "right", "down")}
                          canMoveUp={index > 0}
                          canMoveDown={index < zoneBlocks.right.length - 1}
                        />
                      ))}
                    </SortableContext>
                  </DroppableZone>
                </div>
              </div>

              {/* Footer */}
              <DroppableZone id="footer" title="Footer (Bas)">
                <SortableContext
                  items={zoneBlocks.footer.map((b) => b.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {zoneBlocks.footer.map((block, index) => (
                    <DraggableBlockItem
                      key={block.id}
                      block={block}
                      metadata={block.metadata}
                      onEdit={onBlockEdit}
                      onMoveUp={() => handleMoveBlockInZone(block.id, "footer", "up")}
                      onMoveDown={() => handleMoveBlockInZone(block.id, "footer", "down")}
                      canMoveUp={index > 0}
                      canMoveDown={index < zoneBlocks.footer.length - 1}
                    />
                  ))}
                </SortableContext>
              </DroppableZone>
            </div>

            <DragOverlay>
              {activeBlock && (
                <Card className="w-64 opacity-90">
                  <CardContent className="p-3">
                    <Badge variant="secondary" className="text-xs font-mono">
                      {activeBlock.type}
                    </Badge>
                  </CardContent>
                </Card>
              )}
            </DragOverlay>
          </DndContext>
        </TabsContent>

        <TabsContent value="preview" className="space-y-4 mt-4">
          <div className="rounded-lg border bg-background p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Aperçu de la page</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const url =
                    pageSlug === "home"
                      ? `/${tenantSlug}`
                      : `/${tenantSlug}/${pageSlug}`;
                  window.open(url, "_blank");
                }}
              >
                <Eye className="mr-2 h-4 w-4" />
                Voir la page
              </Button>
            </div>
            <div className="space-y-4">
              {/* Preview simulation - Header avec 6 colonnes */}
              {(zoneBlocks["header-1"].length > 0 ||
                zoneBlocks["header-2"].length > 0 ||
                zoneBlocks["header-3"].length > 0 ||
                zoneBlocks["header-4"].length > 0 ||
                zoneBlocks["header-5"].length > 0 ||
                zoneBlocks["header-6"].length > 0) && (
                <div className="rounded border border-dashed p-2">
                  <div className="text-xs text-muted-foreground mb-2">Header</div>
                  <div className="grid grid-cols-6 gap-2">
                    {[1, 2, 3, 4, 5, 6].map((num) => {
                      const headerZone = `header-${num}` as LayoutZone;
                      const blocks = zoneBlocks[headerZone];
                      return (
                        <div key={num} className="rounded border border-dashed p-1">
                          <div className="text-xs text-muted-foreground mb-1">
                            H{num}
                          </div>
                          <div className="space-y-1">
                            {blocks.map((block) => (
                              <div
                                key={block.id}
                                className="rounded bg-muted/50 p-1 text-xs"
                              >
                                {block.metadata?.label || block.type}
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-12 gap-4">
                {zoneBlocks.left.length > 0 && (
                  <div className="col-span-3 rounded border border-dashed p-2">
                    <div className="text-xs text-muted-foreground mb-2">
                      Gauche
                    </div>
                    <div className="space-y-1">
                      {zoneBlocks.left.map((block) => (
                        <div
                          key={block.id}
                          className="rounded bg-muted/50 p-2 text-xs"
                        >
                          {block.metadata?.label || block.type}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="col-span-6 rounded border border-dashed p-2">
                  <div className="text-xs text-muted-foreground mb-2">
                    Centre
                  </div>
                  <div className="space-y-1">
                    {zoneBlocks.main.map((block) => (
                      <div
                        key={block.id}
                        className="rounded bg-muted/50 p-2 text-xs"
                      >
                        {block.metadata?.label || block.type}
                      </div>
                    ))}
                  </div>
                </div>

                {zoneBlocks.right.length > 0 && (
                  <div className="col-span-3 rounded border border-dashed p-2">
                    <div className="text-xs text-muted-foreground mb-2">
                      Droite
                    </div>
                    <div className="space-y-1">
                      {zoneBlocks.right.map((block) => (
                        <div
                          key={block.id}
                          className="rounded bg-muted/50 p-2 text-xs"
                        >
                          {block.metadata?.label || block.type}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {zoneBlocks.footer.length > 0 && (
                <div className="rounded border border-dashed p-2">
                  <div className="text-xs text-muted-foreground mb-2">
                    Footer
                  </div>
                  <div className="space-y-1">
                    {zoneBlocks.footer.map((block) => (
                      <div
                        key={block.id}
                        className="rounded bg-muted/50 p-2 text-xs"
                      >
                        {block.metadata?.label || block.type}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

