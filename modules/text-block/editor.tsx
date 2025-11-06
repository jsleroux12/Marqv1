"use client";

import { TextBlockData } from "./schema";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function TextBlockEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const textBlock = data as TextBlockData;

  const updateField = (field: keyof TextBlockData, value: unknown) => {
    onChange({ ...textBlock, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="text">Texte</Label>
        <Textarea
          id="text"
          value={textBlock.text}
          onChange={(e) => updateField("text", e.target.value)}
          placeholder="Votre texte ici..."
          rows={6}
        />
      </div>

      <div>
        <Label htmlFor="alignment">Alignement</Label>
        <Select
          value={textBlock.alignment}
          onValueChange={(value) => updateField("alignment", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="left">Gauche</SelectItem>
            <SelectItem value="center">Centre</SelectItem>
            <SelectItem value="right">Droite</SelectItem>
            <SelectItem value="justify">Justifié</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="size">Taille</Label>
        <Select
          value={textBlock.size}
          onValueChange={(value) => updateField("size", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sm">Petit</SelectItem>
            <SelectItem value="md">Moyen</SelectItem>
            <SelectItem value="lg">Grand</SelectItem>
            <SelectItem value="xl">Très grand</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="color">Couleur</Label>
        <Select
          value={textBlock.color}
          onValueChange={(value) => updateField("color", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Par défaut</SelectItem>
            <SelectItem value="muted">Atténué</SelectItem>
            <SelectItem value="primary">Primaire</SelectItem>
            <SelectItem value="secondary">Secondaire</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="maxWidth">Largeur maximale</Label>
        <Select
          value={textBlock.maxWidth}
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
    </div>
  );
}

