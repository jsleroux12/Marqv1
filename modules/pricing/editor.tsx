"use client";

import { PricingData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

export function PricingEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const pricing = data as PricingData;

  const updateField = (field: keyof PricingData, value: unknown) => {
    onChange({ ...pricing, [field]: value });
  };

  const addPlan = () => {
    updateField("plans", [
      ...pricing.plans,
      { name: "", price: "", period: "", features: [], cta: { text: "", href: "" }, highlighted: false },
    ]);
  };

  const removePlan = (index: number) => {
    updateField(
      "plans",
      pricing.plans.filter((_, i) => i !== index)
    );
  };

  const updatePlan = (index: number, field: string, value: unknown) => {
    const updated = [...pricing.plans];
    if (field === "features" && typeof value === "string") {
      updated[index] = { ...updated[index], features: value.split("\n").filter(Boolean) };
    } else if (field.startsWith("cta.")) {
      const ctaField = field.split(".")[1];
      updated[index] = {
        ...updated[index],
        cta: { ...updated[index].cta, [ctaField]: value },
      };
    } else {
      updated[index] = { ...updated[index], [field]: value };
    }
    updateField("plans", updated);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre (optionnel)</Label>
        <Input
          id="heading"
          value={pricing.heading || ""}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Nos tarifs"
        />
      </div>

      <div className="space-y-3">
        <Label>Plans</Label>
        {pricing.plans.map((plan, index) => (
          <div key={index} className="rounded-lg border p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">Plan {index + 1}</span>
              <Button variant="ghost" size="icon" onClick={() => removePlan(index)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2">
              <Input
                value={plan.name}
                onChange={(e) => updatePlan(index, "name", e.target.value)}
                placeholder="Nom du plan"
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  value={plan.price}
                  onChange={(e) => updatePlan(index, "price", e.target.value)}
                  placeholder="Prix (ex: 29€)"
                />
                <Input
                  value={plan.period || ""}
                  onChange={(e) => updatePlan(index, "period", e.target.value)}
                  placeholder="Période (ex: mois)"
                />
              </div>
              <Textarea
                value={plan.features.join("\n")}
                onChange={(e) => updatePlan(index, "features", e.target.value)}
                placeholder="Fonctionnalités (une par ligne)"
                rows={4}
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  value={plan.cta.text}
                  onChange={(e) => updatePlan(index, "cta.text", e.target.value)}
                  placeholder="Texte du bouton"
                />
                <Input
                  value={plan.cta.href}
                  onChange={(e) => updatePlan(index, "cta.href", e.target.value)}
                  placeholder="Lien"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={`highlighted-${index}`}
                  checked={plan.highlighted || false}
                  onCheckedChange={(checked) => updatePlan(index, "highlighted", checked)}
                />
                <label
                  htmlFor={`highlighted-${index}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Plan mis en avant
                </label>
              </div>
            </div>
          </div>
        ))}
        <Button type="button" variant="outline" onClick={addPlan} className="w-full">
          <Plus className="mr-2 h-4 w-4" />
          Ajouter un plan
        </Button>
      </div>
    </div>
  );
}

