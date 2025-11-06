"use client";

import { DividerData } from "./schema";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function DividerEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const divider = data as DividerData;

  const updateField = (field: keyof DividerData, value: unknown) => {
    onChange({ ...divider, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="style">Style</Label>
        <Select
          value={divider.style}
          onValueChange={(value) => updateField("style", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="solid">Plein</SelectItem>
            <SelectItem value="dashed">Tireté</SelectItem>
            <SelectItem value="dotted">Pointillé</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="thickness">Épaisseur</Label>
        <Select
          value={divider.thickness}
          onValueChange={(value) => updateField("thickness", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="thin">Fin</SelectItem>
            <SelectItem value="medium">Moyen</SelectItem>
            <SelectItem value="thick">Épais</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="spacing">Espacement</Label>
        <Select
          value={divider.spacing}
          onValueChange={(value) => updateField("spacing", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Aucun</SelectItem>
            <SelectItem value="sm">Petit</SelectItem>
            <SelectItem value="md">Moyen</SelectItem>
            <SelectItem value="lg">Grand</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

