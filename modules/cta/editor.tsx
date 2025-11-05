"use client";

import { CTAData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function CTAEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const cta = data as CTAData;

  const updateField = (field: keyof CTAData, value: unknown) => {
    onChange({ ...cta, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre</Label>
        <Input
          id="heading"
          value={cta.heading}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Prêt à commencer ?"
        />
      </div>

      <div>
        <Label htmlFor="description">Description (optionnel)</Label>
        <Textarea
          id="description"
          value={cta.description || ""}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Un message accrocheur"
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <Label>Bouton Principal</Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            value={cta.primaryButton.text}
            onChange={(e) =>
              updateField("primaryButton", { ...cta.primaryButton, text: e.target.value })
            }
            placeholder="Texte"
          />
          <Input
            value={cta.primaryButton.href}
            onChange={(e) =>
              updateField("primaryButton", { ...cta.primaryButton, href: e.target.value })
            }
            placeholder="Lien"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Bouton Secondaire (optionnel)</Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            value={cta.secondaryButton?.text || ""}
            onChange={(e) =>
              updateField("secondaryButton", {
                ...cta.secondaryButton,
                text: e.target.value,
                href: cta.secondaryButton?.href || "",
              })
            }
            placeholder="Texte"
          />
          <Input
            value={cta.secondaryButton?.href || ""}
            onChange={(e) =>
              updateField("secondaryButton", {
                ...cta.secondaryButton,
                href: e.target.value,
                text: cta.secondaryButton?.text || "",
              })
            }
            placeholder="Lien"
          />
        </div>
      </div>
    </div>
  );
}

