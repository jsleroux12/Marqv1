"use client";

import { TitleSubtitleData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function TitleSubtitleEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const titleSubtitle = data as TitleSubtitleData;

  const updateField = (field: keyof TitleSubtitleData, value: unknown) => {
    onChange({ ...titleSubtitle, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="title">Titre</Label>
        <Input
          id="title"
          value={titleSubtitle.title}
          onChange={(e) => updateField("title", e.target.value)}
          placeholder="Votre titre"
        />
      </div>

      <div>
        <Label htmlFor="subtitle">Sous-titre (optionnel)</Label>
        <Textarea
          id="subtitle"
          value={titleSubtitle.subtitle || ""}
          onChange={(e) => updateField("subtitle", e.target.value)}
          placeholder="Votre sous-titre"
          rows={2}
        />
      </div>

      <div>
        <Label htmlFor="alignment">Alignement</Label>
        <Select
          value={titleSubtitle.alignment}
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

      <div>
        <Label htmlFor="titleSize">Taille du titre</Label>
        <Select
          value={titleSubtitle.titleSize}
          onValueChange={(value) => updateField("titleSize", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sm">Petit</SelectItem>
            <SelectItem value="md">Moyen</SelectItem>
            <SelectItem value="lg">Grand</SelectItem>
            <SelectItem value="xl">Très grand</SelectItem>
            <SelectItem value="2xl">Extra large</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="spacing">Espacement</Label>
        <Select
          value={titleSubtitle.spacing}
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

