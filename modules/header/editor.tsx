"use client";

import { HeaderData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, X } from "lucide-react";

export function HeaderEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const header = data as HeaderData;

  const updateField = (field: keyof HeaderData, value: unknown) => {
    onChange({ ...header, [field]: value });
  };

  const addNavigationItem = () => {
    const nav = header.navigation || [];
    updateField("navigation", [...nav, { label: "", href: "" }]);
  };

  const removeNavigationItem = (index: number) => {
    const nav = header.navigation || [];
    updateField("navigation", nav.filter((_, i) => i !== index));
  };

  const updateNavigationItem = (index: number, field: "label" | "href", value: string) => {
    const nav = header.navigation || [];
    const updated = [...nav];
    updated[index] = { ...updated[index], [field]: value };
    updateField("navigation", updated);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="logoText">Texte du logo</Label>
        <Input
          id="logoText"
          value={header.logoText || ""}
          onChange={(e) => updateField("logoText", e.target.value)}
          placeholder="Mon Site"
        />
      </div>

      <div>
        <Label htmlFor="logo">URL du logo (optionnel)</Label>
        <Input
          id="logo"
          value={header.logo || ""}
          onChange={(e) => updateField("logo", e.target.value || null)}
          placeholder="https://..."
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Navigation</Label>
          <Button type="button" variant="outline" size="sm" onClick={addNavigationItem}>
            <Plus className="h-4 w-4 mr-1" />
            Ajouter
          </Button>
        </div>
        {(header.navigation || []).map((item, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={item.label}
              onChange={(e) => updateNavigationItem(index, "label", e.target.value)}
              placeholder="Label"
            />
            <Input
              value={item.href}
              onChange={(e) => updateNavigationItem(index, "href", e.target.value)}
              placeholder="/lien"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => removeNavigationItem(index)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <Label>Call-to-Action (optionnel)</Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            value={header.cta?.text || ""}
            onChange={(e) =>
              updateField("cta", { ...header.cta, text: e.target.value, href: header.cta?.href || "" })
            }
            placeholder="Texte"
          />
          <Input
            value={header.cta?.href || ""}
            onChange={(e) =>
              updateField("cta", { ...header.cta, href: e.target.value, text: header.cta?.text || "" })
            }
            placeholder="/lien"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="sticky"
          checked={header.sticky}
          onCheckedChange={(checked) => updateField("sticky", checked)}
        />
        <Label htmlFor="sticky" className="cursor-pointer">
          Header fixe (sticky)
        </Label>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="transparent"
          checked={header.transparent}
          onCheckedChange={(checked) => updateField("transparent", checked)}
        />
        <Label htmlFor="transparent" className="cursor-pointer">
          Fond transparent
        </Label>
      </div>
    </div>
  );
}

