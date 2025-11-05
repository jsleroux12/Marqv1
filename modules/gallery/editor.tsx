"use client";

import { GalleryData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, X } from "lucide-react";

export function GalleryEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const gallery = data as GalleryData;

  const updateField = (field: keyof GalleryData, value: unknown) => {
    onChange({ ...gallery, [field]: value });
  };

  const addImage = () => {
    updateField("images", [...gallery.images, { url: "", alt: "" }]);
  };

  const removeImage = (index: number) => {
    updateField(
      "images",
      gallery.images.filter((_, i) => i !== index)
    );
  };

  const updateImage = (index: number, field: "url" | "alt", value: string) => {
    const updated = [...gallery.images];
    updated[index] = { ...updated[index], [field]: value };
    updateField("images", updated);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre (optionnel)</Label>
        <Input
          id="heading"
          value={gallery.heading || ""}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Titre de la galerie"
        />
      </div>

      <div>
        <Label htmlFor="columns">Nombre de colonnes</Label>
        <Select value={gallery.columns} onValueChange={(value) => updateField("columns", value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2">2 colonnes</SelectItem>
            <SelectItem value="3">3 colonnes</SelectItem>
            <SelectItem value="4">4 colonnes</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <Label>Images</Label>
        {gallery.images.map((image, index) => (
          <div key={index} className="rounded-lg border p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">Image {index + 1}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeImage(index)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2">
              <Input
                value={image.url}
                onChange={(e) => updateImage(index, "url", e.target.value)}
                placeholder="URL de l'image"
              />
              <Input
                value={image.alt}
                onChange={(e) => updateImage(index, "alt", e.target.value)}
                placeholder="Description"
              />
            </div>
          </div>
        ))}
        <Button type="button" variant="outline" onClick={addImage} className="w-full">
          <Plus className="mr-2 h-4 w-4" />
          Ajouter une image
        </Button>
      </div>
    </div>
  );
}

