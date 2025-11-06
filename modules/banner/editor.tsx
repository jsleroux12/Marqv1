"use client";

import { BannerData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export function BannerEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const banner = data as BannerData;

  const updateField = (field: keyof BannerData, value: unknown) => {
    onChange({ ...banner, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="text">Texte</Label>
        <Input
          id="text"
          value={banner.text}
          onChange={(e) => updateField("text", e.target.value)}
          placeholder="Texte de la bannière"
        />
      </div>

      <div>
        <Label htmlFor="variant">Variante</Label>
        <Select
          value={banner.variant}
          onValueChange={(value) => updateField("variant", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Par défaut</SelectItem>
            <SelectItem value="success">Succès</SelectItem>
            <SelectItem value="warning">Avertissement</SelectItem>
            <SelectItem value="error">Erreur</SelectItem>
            <SelectItem value="info">Information</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="dismissible"
          checked={banner.dismissible}
          onCheckedChange={(checked) => updateField("dismissible", checked)}
        />
        <Label htmlFor="dismissible" className="cursor-pointer">
          Fermable (dismissible)
        </Label>
      </div>

      <div className="space-y-2">
        <Label>Call-to-Action (optionnel)</Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            value={banner.cta?.text || ""}
            onChange={(e) =>
              updateField("cta", { ...banner.cta, text: e.target.value, href: banner.cta?.href || "" })
            }
            placeholder="Texte"
          />
          <Input
            value={banner.cta?.href || ""}
            onChange={(e) =>
              updateField("cta", { ...banner.cta, href: e.target.value, text: banner.cta?.text || "" })
            }
            placeholder="/lien"
          />
        </div>
      </div>
    </div>
  );
}

