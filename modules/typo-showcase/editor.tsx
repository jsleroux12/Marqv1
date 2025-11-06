"use client";

import { TypoShowcaseData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export function TypoShowcaseEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const typo = data as TypoShowcaseData;

  const updateField = (field: keyof TypoShowcaseData, value: unknown) => {
    onChange({ ...typo, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre</Label>
        <Input
          id="heading"
          value={typo.heading}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Votre titre"
        />
      </div>

      <div>
        <Label htmlFor="paragraph">Paragraphe (optionnel)</Label>
        <Textarea
          id="paragraph"
          value={typo.paragraph || ""}
          onChange={(e) => updateField("paragraph", e.target.value)}
          placeholder="Votre paragraphe"
          rows={3}
        />
      </div>

      <div>
        <Label htmlFor="alignment">Alignement</Label>
        <Select
          value={typo.alignment}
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

      <div className="flex items-center space-x-2">
        <Checkbox
          id="showAllSizes"
          checked={typo.showAllSizes}
          onCheckedChange={(checked) => updateField("showAllSizes", checked)}
        />
        <Label htmlFor="showAllSizes" className="cursor-pointer">
          Afficher toutes les tailles de texte
        </Label>
      </div>
    </div>
  );
}

