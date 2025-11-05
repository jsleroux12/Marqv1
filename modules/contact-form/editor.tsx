"use client";

import { ContactFormData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactFormEditor({
  data,
  onChange,
}: {
  data: unknown;
  onChange: (data: unknown) => void;
}) {
  const form = data as ContactFormData;

  const updateField = (field: keyof ContactFormData, value: unknown) => {
    onChange({ ...form, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre</Label>
        <Input
          id="heading"
          value={form.heading}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Contactez-nous"
        />
      </div>

      <div>
        <Label htmlFor="description">Description (optionnel)</Label>
        <Textarea
          id="description"
          value={form.description || ""}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Nous sommes là pour vous aider"
          rows={2}
        />
      </div>

      <div>
        <Label htmlFor="submitText">Texte du bouton</Label>
        <Input
          id="submitText"
          value={form.submitText}
          onChange={(e) => updateField("submitText", e.target.value)}
          placeholder="Envoyer"
        />
      </div>
    </div>
  );
}

