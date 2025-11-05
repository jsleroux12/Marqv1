"use client";

import { FeaturesData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, X } from "lucide-react";

export function FeaturesEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const features = data as FeaturesData;

  const updateField = (field: keyof FeaturesData, value: unknown) => {
    onChange({ ...features, [field]: value });
  };

  const addFeature = () => {
    updateField("features", [...features.features, { icon: "star", title: "", description: "" }]);
  };

  const removeFeature = (index: number) => {
    updateField(
      "features",
      features.features.filter((_, i) => i !== index)
    );
  };

  const updateFeature = (index: number, field: "icon" | "title" | "description", value: string) => {
    const updated = [...features.features];
    updated[index] = { ...updated[index], [field]: value };
    updateField("features", updated);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre (optionnel)</Label>
        <Input
          id="heading"
          value={features.heading || ""}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Nos fonctionnalités"
        />
      </div>

      <div className="space-y-3">
        <Label>Fonctionnalités</Label>
        {features.features.map((feature, index) => (
          <div key={index} className="rounded-lg border p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">Fonctionnalité {index + 1}</span>
              <Button variant="ghost" size="icon" onClick={() => removeFeature(index)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2">
              <Select
                value={feature.icon}
                onValueChange={(value) => updateFeature(index, "icon", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rocket">Fusée</SelectItem>
                  <SelectItem value="shield">Bouclier</SelectItem>
                  <SelectItem value="users">Utilisateurs</SelectItem>
                  <SelectItem value="zap">Éclair</SelectItem>
                  <SelectItem value="star">Étoile</SelectItem>
                  <SelectItem value="heart">Cœur</SelectItem>
                </SelectContent>
              </Select>
              <Input
                value={feature.title}
                onChange={(e) => updateFeature(index, "title", e.target.value)}
                placeholder="Titre"
              />
              <Textarea
                value={feature.description}
                onChange={(e) => updateFeature(index, "description", e.target.value)}
                placeholder="Description"
                rows={2}
              />
            </div>
          </div>
        ))}
        <Button type="button" variant="outline" onClick={addFeature} className="w-full">
          <Plus className="mr-2 h-4 w-4" />
          Ajouter une fonctionnalité
        </Button>
      </div>
    </div>
  );
}

