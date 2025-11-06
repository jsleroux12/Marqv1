"use client";

import { FeatureListData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";

export function FeatureListEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const featureList = data as FeatureListData;

  const updateField = (field: keyof FeatureListData, value: unknown) => {
    onChange({ ...featureList, [field]: value });
  };

  const addFeature = () => {
    const features = featureList.features || [];
    updateField("features", [...features, { title: "", description: "", icon: "" }]);
  };

  const removeFeature = (index: number) => {
    const features = featureList.features || [];
    updateField("features", features.filter((_, i) => i !== index));
  };

  const updateFeature = (index: number, field: "title" | "description" | "icon", value: string) => {
    const features = featureList.features || [];
    const updated = [...features];
    updated[index] = { ...updated[index], [field]: value };
    updateField("features", updated);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre (optionnel)</Label>
        <Input
          id="heading"
          value={featureList.heading || ""}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Titre de la liste"
        />
      </div>

      <div>
        <Label htmlFor="description">Description (optionnel)</Label>
        <Textarea
          id="description"
          value={featureList.description || ""}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Description"
          rows={2}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="layout">Disposition</Label>
          <Select
            value={featureList.layout}
            onValueChange={(value) => updateField("layout", value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="list">Liste</SelectItem>
              <SelectItem value="grid">Grille</SelectItem>
              <SelectItem value="compact">Compact</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {featureList.layout === "grid" && (
          <div>
            <Label htmlFor="columns">Colonnes</Label>
            <Input
              id="columns"
              type="number"
              min="1"
              max="4"
              value={featureList.columns}
              onChange={(e) => updateField("columns", parseInt(e.target.value) || 2)}
            />
          </div>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Fonctionnalités</Label>
          <Button type="button" variant="outline" size="sm" onClick={addFeature}>
            <Plus className="h-4 w-4 mr-1" />
            Ajouter
          </Button>
        </div>
        {(featureList.features || []).map((feature, index) => (
          <div key={index} className="border rounded-lg p-4 space-y-2">
            <div className="flex gap-2">
              <Input
                value={feature.title}
                onChange={(e) => updateFeature(index, "title", e.target.value)}
                placeholder="Titre"
              />
              <Input
                value={feature.icon || ""}
                onChange={(e) => updateFeature(index, "icon", e.target.value)}
                placeholder="Icône (emoji)"
                className="w-20"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeFeature(index)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <Textarea
              value={feature.description || ""}
              onChange={(e) => updateFeature(index, "description", e.target.value)}
              placeholder="Description (optionnel)"
              rows={2}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

