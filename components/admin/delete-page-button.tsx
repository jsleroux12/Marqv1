"use client";

import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { deletePageAction } from "@/app/admin/actions";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface DeletePageButtonProps {
  pageId: string;
  pageTitle: string;
}

export function DeletePageButton({ pageId, pageTitle }: DeletePageButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer la page "${pageTitle}" ? Cette action est irréversible.`)) {
      return;
    }

    setIsDeleting(true);
    try {
      await deletePageAction(pageId);
      router.refresh();
    } catch (error) {
      console.error("Error deleting page:", error);
      alert("Erreur lors de la suppression de la page");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Button
      variant="destructive"
      size="sm"
      onClick={handleDelete}
      disabled={isDeleting}
    >
      <Trash2 className="mr-2 h-4 w-4" />
      {isDeleting ? "Suppression..." : "Supprimer"}
    </Button>
  );
}

