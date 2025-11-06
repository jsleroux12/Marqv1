"use client";

import { ValuePropData } from "./schema";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ValuePropEditor({
  data,
  onChange,
}: {
  data: unknown;
  onChange: (data: unknown) => void;
}) {
  const valueProp = data as ValuePropData;

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre principal</Label>
        <Input
          id="heading"
          value={valueProp.heading || ""}
          onChange={(e) => onChange({ ...valueProp, heading: e.target.value })}
          placeholder="Votre proposition de valeur"
        />
      </div>

      <div>
        <Label htmlFor="subheading">Sous-titre</Label>
        <Input
          id="subheading"
          value={valueProp.subheading || ""}
          onChange={(e) => onChange({ ...valueProp, subheading: e.target.value })}
          placeholder="Sous-titre accrocheur"
        />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={valueProp.description || ""}
          onChange={(e) => onChange({ ...valueProp, description: e.target.value })}
          placeholder="Description détaillée de votre proposition de valeur..."
          rows={4}
        />
      </div>

      <div>
        <Label htmlFor="image">URL de l'image</Label>
        <Input
          id="image"
          type="url"
          value={valueProp.image || ""}
          onChange={(e) => onChange({ ...valueProp, image: e.target.value })}
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div>
        <Label htmlFor="alignment">Alignement</Label>
        <Select
          value={valueProp.alignment || "left"}
          onValueChange={(value) => onChange({ ...valueProp, alignment: value as "left" | "right" })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="left">Image à droite</SelectItem>
            <SelectItem value="right">Image à gauche</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Call-to-Action</Label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="cta-text">Texte</Label>
            <Input
              id="cta-text"
              value={valueProp.cta?.text || ""}
              onChange={(e) => onChange({
                ...valueProp,
                cta: { ...valueProp.cta, text: e.target.value, href: valueProp.cta?.href || "" },
              })}
              placeholder="En savoir plus"
            />
          </div>
          <div>
            <Label htmlFor="cta-href">Lien</Label>
            <Input
              id="cta-href"
              value={valueProp.cta?.href || ""}
              onChange={(e) => onChange({
                ...valueProp,
                cta: { ...valueProp.cta, text: valueProp.cta?.text || "", href: e.target.value },
              })}
              placeholder="/contact"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

