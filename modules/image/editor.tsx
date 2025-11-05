"use client";

import { ImageData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function ImageEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const image = data as ImageData;

  const updateField = (field: keyof ImageData, value: unknown) => {
    onChange({ ...image, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="url">URL de l'image</Label>
        <Input
          id="url"
          value={image.url}
          onChange={(e) => updateField("url", e.target.value)}
          placeholder="https://..."
        />
      </div>

      <div>
        <Label htmlFor="alt">Texte alternatif</Label>
        <Input
          id="alt"
          value={image.alt}
          onChange={(e) => updateField("alt", e.target.value)}
          placeholder="Description de l'image"
        />
      </div>

      <div>
        <Label htmlFor="caption">Légende (optionnel)</Label>
        <Textarea
          id="caption"
          value={image.caption || ""}
          onChange={(e) => updateField("caption", e.target.value)}
          placeholder="Légende affichée sous l'image"
          rows={2}
        />
      </div>

      <div>
        <Label htmlFor="width">Largeur</Label>
        <Select
          value={image.width}
          onValueChange={(value) => updateField("width", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sm">Petite</SelectItem>
            <SelectItem value="md">Moyenne</SelectItem>
            <SelectItem value="lg">Grande</SelectItem>
            <SelectItem value="full">Pleine largeur</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

