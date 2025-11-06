"use client";

import { QuoteData } from "./schema";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function QuoteEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const quote = data as QuoteData;

  const updateField = (field: keyof QuoteData, value: unknown) => {
    onChange({ ...quote, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="quote">Citation</Label>
        <Textarea
          id="quote"
          value={quote.quote}
          onChange={(e) => updateField("quote", e.target.value)}
          placeholder="Votre citation ici..."
          rows={4}
        />
      </div>

      <div>
        <Label htmlFor="author">Auteur (optionnel)</Label>
        <Input
          id="author"
          value={quote.author || ""}
          onChange={(e) => updateField("author", e.target.value)}
          placeholder="Nom de l'auteur"
        />
      </div>

      <div>
        <Label htmlFor="alignment">Alignement</Label>
        <Select
          value={quote.alignment}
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
        <Label htmlFor="variant">Style</Label>
        <Select
          value={quote.variant}
          onValueChange={(value) => updateField("variant", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Par défaut</SelectItem>
            <SelectItem value="bordered">Bordure</SelectItem>
            <SelectItem value="highlighted">Surbrillance</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="size">Taille</Label>
        <Select
          value={quote.size}
          onValueChange={(value) => updateField("size", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sm">Petit</SelectItem>
            <SelectItem value="md">Moyen</SelectItem>
            <SelectItem value="lg">Grand</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

