"use client";

import type { CalloutData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CalloutEditorProps {
  data: unknown;
  onChange: (data: unknown) => void;
}

export function CalloutEditor({ data, onChange }: CalloutEditorProps) {
  const callout = data as CalloutData;

  const updateField = (field: keyof CalloutData, value: unknown) => {
    onChange({ ...callout, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="title">Titre (optionnel)</Label>
        <Input
          id="title"
          value={callout.title || ""}
          onChange={(e) => updateField("title", e.target.value)}
          placeholder="Titre de l'encadré"
        />
      </div>

      <div>
        <Label htmlFor="content">Contenu</Label>
        <Textarea
          id="content"
          value={callout.content}
          onChange={(e) => updateField("content", e.target.value)}
          placeholder="Votre message ici..."
          rows={4}
        />
      </div>

      <div>
        <Label htmlFor="variant">Type</Label>
        <Select
          value={callout.variant}
          onValueChange={(value) => updateField("variant", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="info">Information</SelectItem>
            <SelectItem value="warning">Avertissement</SelectItem>
            <SelectItem value="success">Succès</SelectItem>
            <SelectItem value="error">Erreur</SelectItem>
            <SelectItem value="default">Par défaut</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="icon">Icône (optionnel, nom Lucide)</Label>
        <Input
          id="icon"
          value={callout.icon || ""}
          onChange={(e) => updateField("icon", e.target.value || undefined)}
          placeholder="ex: Star, Heart, etc."
        />
        <p className="text-xs text-muted-foreground mt-1">
          Laissez vide pour utiliser l'icône par défaut du type
        </p>
      </div>
    </div>
  );
}

