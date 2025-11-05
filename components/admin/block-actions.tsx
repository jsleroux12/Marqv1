"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Eye, Edit, Copy, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";

interface BlockActionsProps {
  blockType: string;
}

export function BlockActions({ blockType }: BlockActionsProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleDelete = () => {
    // Note: Les modules du registry ne peuvent pas être supprimés car ils sont dans le code
    // On peut seulement désactiver leur utilisation ou créer un système de modules personnalisés
    alert("Les modules système ne peuvent pas être supprimés. Ils font partie du code source.");
    setShowDeleteDialog(false);
  };

  const handleDuplicate = () => {
    // Fonction pour dupliquer un module (créer un template personnalisé)
    alert("Fonctionnalité de duplication à venir. Vous pourrez créer des templates personnalisés basés sur ce module.");
  };

  return (
    <div className="flex gap-2">
      <Button variant="outline" size="sm" asChild>
        <Link href={`/admin/blocks/${blockType}`}>
          <Eye className="mr-2 h-4 w-4" />
          Voir
        </Link>
      </Button>
      <Button variant="outline" size="sm" asChild>
        <Link href={`/admin/blocks/${blockType}`}>
          <Edit className="mr-2 h-4 w-4" />
          Modifier
        </Link>
      </Button>
      <Button variant="outline" size="sm" onClick={handleDuplicate}>
        <Copy className="mr-2 h-4 w-4" />
        Dupliquer
      </Button>
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
            <Trash2 className="mr-2 h-4 w-4" />
            Supprimer
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Supprimer le module</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer ce module ? Cette action ne peut pas être annulée.
              <br />
              <br />
              <strong>Note:</strong> Les modules système ne peuvent pas être supprimés car ils font partie du code source.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Annuler
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

