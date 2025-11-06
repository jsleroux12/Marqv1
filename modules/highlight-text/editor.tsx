"use client";

import { HighlightTextData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function HighlightTextEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const highlight = data as HighlightTextData;

  const updateField = (field: keyof HighlightTextData, value: unknown) => {
    onChange({ ...highlight, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="text">Texte</Label>
        <Input
          id="text"
          value={highlight.text}
          onChange={(e) => updateField("text", e.target.value)}
          placeholder="Texte à mettre en évidence"
        />
      </div>

      <div>
        <Label htmlFor="highlightColor">Couleur de surbrillance</Label>
        <Select
          value={highlight.highlightColor}
          onValueChange={(value) => updateField("highlightColor", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="yellow">Jaune</SelectItem>
            <SelectItem value="blue">Bleu</SelectItem>
            <SelectItem value="green">Vert</SelectItem>
            <SelectItem value="red">Rouge</SelectItem>
            <SelectItem value="purple">Violet</SelectItem>
            <SelectItem value="pink">Rose</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="variant">Style</Label>
        <Select
          value={highlight.variant}
          onValueChange={(value) => updateField("variant", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="underline">Souligné</SelectItem>
            <SelectItem value="background">Fond coloré</SelectItem>
            <SelectItem value="outline">Bordure</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="alignment">Alignement</Label>
        <Select
          value={highlight.alignment}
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

