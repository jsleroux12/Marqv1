"use client";

import { useState } from "react";
import { BadgesData } from "./schema";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";

export function BadgesEditor({
  data,
  onChange,
}: {
  data: unknown;
  onChange: (data: unknown) => void;
}) {
  const badges = data as BadgesData;

  const addBadge = () => {
    onChange({
      ...badges,
      badges: [
        ...(badges.badges || []),
        { text: "", variant: "default" },
      ],
    });
  };

  const updateBadge = (index: number, field: string, value: string) => {
    const updated = [...(badges.badges || [])];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...badges, badges: updated });
  };

  const removeBadge = (index: number) => {
    const updated = [...(badges.badges || [])];
    updated.splice(index, 1);
    onChange({ ...badges, badges: updated });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre</Label>
        <Input
          id="heading"
          value={badges.heading || ""}
          onChange={(e) => onChange({ ...badges, heading: e.target.value })}
          placeholder="Badges"
        />
      </div>

      <div>
        <Label htmlFor="alignment">Alignement</Label>
        <Select
          value={badges.alignment || "center"}
          onValueChange={(value) => onChange({ ...badges, alignment: value as "left" | "center" | "right" })}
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

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>Badges</Label>
          <Button type="button" size="sm" onClick={addBadge}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un badge
          </Button>
        </div>

        {badges.badges?.map((badge, index) => (
          <div key={index} className="rounded-lg border p-4 space-y-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Badge {index + 1}</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeBadge(index)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div>
              <Label htmlFor={`text-${index}`}>Texte</Label>
              <Input
                id={`text-${index}`}
                value={badge.text}
                onChange={(e) => updateBadge(index, "text", e.target.value)}
                placeholder="Nouveau"
              />
            </div>

            <div>
              <Label htmlFor={`variant-${index}`}>Style</Label>
              <Select
                value={badge.variant || "default"}
                onValueChange={(value) => updateBadge(index, "variant", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Par défaut</SelectItem>
                  <SelectItem value="secondary">Secondaire</SelectItem>
                  <SelectItem value="outline">Contour</SelectItem>
                  <SelectItem value="destructive">Destructif</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

