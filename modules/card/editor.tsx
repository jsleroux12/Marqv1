"use client";

import { CardData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function CardEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const card = data as CardData;

  const updateField = (field: keyof CardData, value: unknown) => {
    onChange({ ...card, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="title">Titre</Label>
        <Input
          id="title"
          value={card.title || ""}
          onChange={(e) => updateField("title", e.target.value)}
          placeholder="Titre de la carte"
        />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={card.description || ""}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Description"
          rows={3}
        />
      </div>

      <div>
        <Label htmlFor="image">URL de l'image (optionnel)</Label>
        <Input
          id="image"
          value={card.image || ""}
          onChange={(e) => updateField("image", e.target.value || null)}
          placeholder="https://..."
        />
      </div>

      <div>
        <Label htmlFor="variant">Variante</Label>
        <Select
          value={card.variant}
          onValueChange={(value) => updateField("variant", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Par défaut</SelectItem>
            <SelectItem value="outline">Contour</SelectItem>
            <SelectItem value="elevated">Élevé</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Call-to-Action (optionnel)</Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            value={card.cta?.text || ""}
            onChange={(e) =>
              updateField("cta", { ...card.cta, text: e.target.value, href: card.cta?.href || "" })
            }
            placeholder="Texte"
          />
          <Input
            value={card.cta?.href || ""}
            onChange={(e) =>
              updateField("cta", { ...card.cta, href: e.target.value, text: card.cta?.text || "" })
            }
            placeholder="/lien"
          />
        </div>
      </div>
    </div>
  );
}

