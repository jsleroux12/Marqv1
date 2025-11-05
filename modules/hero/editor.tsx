"use client";

import { HeroData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function HeroEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const hero = data as HeroData;

  const updateField = (field: keyof HeroData, value: unknown) => {
    onChange({ ...hero, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre principal</Label>
        <Input
          id="heading"
          value={hero.heading}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Votre titre accrocheur"
        />
      </div>

      <div>
        <Label htmlFor="subheading">Sous-titre</Label>
        <Textarea
          id="subheading"
          value={hero.subheading || ""}
          onChange={(e) => updateField("subheading", e.target.value)}
          placeholder="Description courte"
          rows={2}
        />
      </div>

      <div>
        <Label htmlFor="alignment">Alignement</Label>
        <Select
          value={hero.alignment}
          onValueChange={(value) => updateField("alignment", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="left">Gauche</SelectItem>
            <SelectItem value="center">Centre</SelectItem>
            <SelectItem value="right">Droite</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Call-to-Action Principal</Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            value={hero.cta?.text || ""}
            onChange={(e) =>
              updateField("cta", { ...hero.cta, text: e.target.value, href: hero.cta?.href || "" })
            }
            placeholder="Texte du bouton"
          />
          <Input
            value={hero.cta?.href || ""}
            onChange={(e) =>
              updateField("cta", { ...hero.cta, href: e.target.value, text: hero.cta?.text || "" })
            }
            placeholder="Lien"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Call-to-Action Secondaire (optionnel)</Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            value={hero.secondaryCta?.text || ""}
            onChange={(e) =>
              updateField("secondaryCta", { ...hero.secondaryCta, text: e.target.value, href: hero.secondaryCta?.href || "" })
            }
            placeholder="Texte du bouton"
          />
          <Input
            value={hero.secondaryCta?.href || ""}
            onChange={(e) =>
              updateField("secondaryCta", { ...hero.secondaryCta, href: e.target.value, text: hero.secondaryCta?.text || "" })
            }
            placeholder="Lien"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="image">URL de l'image (optionnel)</Label>
        <Input
          id="image"
          value={hero.image || ""}
          onChange={(e) => updateField("image", e.target.value || null)}
          placeholder="https://..."
        />
      </div>
    </div>
  );
}

