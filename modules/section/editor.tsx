"use client";

import { SectionData } from "./schema";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function SectionEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const section = data as SectionData;

  const updateField = (field: keyof SectionData, value: unknown) => {
    onChange({ ...section, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="padding">Espacement vertical</Label>
        <Select
          value={section.padding}
          onValueChange={(value) => updateField("padding", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Aucun</SelectItem>
            <SelectItem value="sm">Petit</SelectItem>
            <SelectItem value="md">Moyen</SelectItem>
            <SelectItem value="lg">Grand</SelectItem>
            <SelectItem value="xl">Très grand</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="background">Fond</Label>
        <Select
          value={section.background}
          onValueChange={(value) => updateField("background", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Aucun</SelectItem>
            <SelectItem value="muted">Muted</SelectItem>
            <SelectItem value="primary">Primaire</SelectItem>
            <SelectItem value="secondary">Secondaire</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="maxWidth">Largeur maximale</Label>
        <Select
          value={section.maxWidth}
          onValueChange={(value) => updateField("maxWidth", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sm">Petit</SelectItem>
            <SelectItem value="md">Moyen</SelectItem>
            <SelectItem value="lg">Grand</SelectItem>
            <SelectItem value="xl">Très grand</SelectItem>
            <SelectItem value="full">Plein</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="alignment">Alignement</Label>
        <Select
          value={section.alignment}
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
    </div>
  );
}

