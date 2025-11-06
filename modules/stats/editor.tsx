"use client";

import { useState } from "react";
import { StatsData } from "./schema";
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

export function StatsEditor({
  data,
  onChange,
}: {
  data: unknown;
  onChange: (data: unknown) => void;
}) {
  const stats = data as StatsData;

  const addStat = () => {
    onChange({
      ...stats,
      stats: [
        ...(stats.stats || []),
        { value: "0", label: "", icon: "", suffix: "" },
      ],
    });
  };

  const updateStat = (index: number, field: string, value: string) => {
    const updated = [...(stats.stats || [])];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...stats, stats: updated });
  };

  const removeStat = (index: number) => {
    const updated = [...(stats.stats || [])];
    updated.splice(index, 1);
    onChange({ ...stats, stats: updated });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre</Label>
        <Input
          id="heading"
          value={stats.heading || ""}
          onChange={(e) => onChange({ ...stats, heading: e.target.value })}
          placeholder="Nos statistiques"
        />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={stats.description || ""}
          onChange={(e) => onChange({ ...stats, description: e.target.value })}
          placeholder="Description des statistiques..."
          rows={2}
        />
      </div>

      <div>
        <Label htmlFor="columns">Nombre de colonnes</Label>
        <Select
          value={stats.columns || "4"}
          onValueChange={(value) => onChange({ ...stats, columns: value as "2" | "3" | "4" })}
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
          <Label>Statistiques</Label>
          <Button type="button" size="sm" onClick={addStat}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter une statistique
          </Button>
        </div>

        {stats.stats?.map((stat, index) => (
          <div key={index} className="rounded-lg border p-4 space-y-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Statistique {index + 1}</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeStat(index)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div>
              <Label htmlFor={`value-${index}`}>Valeur</Label>
              <Input
                id={`value-${index}`}
                value={stat.value}
                onChange={(e) => updateStat(index, "value", e.target.value)}
                placeholder="1000"
              />
            </div>

            <div>
              <Label htmlFor={`suffix-${index}`}>Suffixe (optionnel)</Label>
              <Input
                id={`suffix-${index}`}
                value={stat.suffix || ""}
                onChange={(e) => updateStat(index, "suffix", e.target.value)}
                placeholder="+"
              />
            </div>

            <div>
              <Label htmlFor={`label-${index}`}>Label</Label>
              <Input
                id={`label-${index}`}
                value={stat.label}
                onChange={(e) => updateStat(index, "label", e.target.value)}
                placeholder="Clients satisfaits"
              />
            </div>

            <div>
              <Label htmlFor={`icon-${index}`}>Icône (optionnel)</Label>
              <Input
                id={`icon-${index}`}
                value={stat.icon || ""}
                onChange={(e) => updateStat(index, "icon", e.target.value)}
                placeholder="trending, users, award, etc."
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

