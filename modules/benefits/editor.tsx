"use client";

import { useState } from "react";
import { BenefitsData } from "./schema";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";

export function BenefitsEditor({
  data,
  onChange,
}: {
  data: unknown;
  onChange: (data: unknown) => void;
}) {
  const benefits = data as BenefitsData;

  const addBenefit = () => {
    onChange({
      ...benefits,
      benefits: [
        ...(benefits.benefits || []),
        { icon: "check", title: "", description: "" },
      ],
    });
  };

  const updateBenefit = (index: number, field: string, value: string) => {
    const updated = [...(benefits.benefits || [])];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...benefits, benefits: updated });
  };

  const removeBenefit = (index: number) => {
    const updated = [...(benefits.benefits || [])];
    updated.splice(index, 1);
    onChange({ ...benefits, benefits: updated });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre</Label>
        <Input
          id="heading"
          value={benefits.heading || ""}
          onChange={(e) => onChange({ ...benefits, heading: e.target.value })}
          placeholder="Nos avantages"
        />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={benefits.description || ""}
          onChange={(e) => onChange({ ...benefits, description: e.target.value })}
          placeholder="Découvrez tous les avantages..."
          rows={2}
        />
      </div>

      <div>
        <Label htmlFor="columns">Nombre de colonnes</Label>
        <Select
          value={benefits.columns || "3"}
          onValueChange={(value) => onChange({ ...benefits, columns: value as "2" | "3" | "4" })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2">2 colonnes</SelectItem>
            <SelectItem value="3">3 colonnes</SelectItem>
            <SelectItem value="4">4 colonnes</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>Avantages</Label>
          <Button type="button" size="sm" onClick={addBenefit}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un avantage
          </Button>
        </div>

        {benefits.benefits?.map((benefit, index) => (
          <div key={index} className="rounded-lg border p-4 space-y-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Avantage {index + 1}</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeBenefit(index)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div>
              <Label htmlFor={`icon-${index}`}>Icône</Label>
              <Input
                id={`icon-${index}`}
                value={benefit.icon || ""}
                onChange={(e) => updateBenefit(index, "icon", e.target.value)}
                placeholder="check, rocket, shield, etc."
              />
            </div>

            <div>
              <Label htmlFor={`title-${index}`}>Titre</Label>
              <Input
                id={`title-${index}`}
                value={benefit.title}
                onChange={(e) => updateBenefit(index, "title", e.target.value)}
                placeholder="Titre de l'avantage"
              />
            </div>

            <div>
              <Label htmlFor={`description-${index}`}>Description</Label>
              <Textarea
                id={`description-${index}`}
                value={benefit.description}
                onChange={(e) => updateBenefit(index, "description", e.target.value)}
                placeholder="Description de l'avantage"
                rows={2}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

