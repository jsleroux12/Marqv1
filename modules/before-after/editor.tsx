"use client";

import { BeforeAfterData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function BeforeAfterEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const beforeAfter = data as BeforeAfterData;

  const updateField = (field: keyof BeforeAfterData, value: unknown) => {
    onChange({ ...beforeAfter, [field]: value });
  };

  const updateBeforeImage = (field: string, value: string) => {
    onChange({
      ...beforeAfter,
      beforeImage: {
        ...beforeAfter.beforeImage,
        [field]: value,
      },
    });
  };

  const updateAfterImage = (field: string, value: string) => {
    onChange({
      ...beforeAfter,
      afterImage: {
        ...beforeAfter.afterImage,
        [field]: value,
      },
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre (optionnel)</Label>
        <Input
          id="heading"
          value={beforeAfter.heading || ""}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Titre de la comparaison"
        />
      </div>

      <div>
        <Label htmlFor="description">Description (optionnel)</Label>
        <Textarea
          id="description"
          value={beforeAfter.description || ""}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Description de la comparaison"
          rows={2}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Image "Avant"</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label>URL de l'image</Label>
              <Input
                value={beforeAfter.beforeImage?.url || ""}
                onChange={(e) => updateBeforeImage("url", e.target.value)}
                placeholder="https://..."
              />
            </div>

            <div>
              <Label>Texte alternatif</Label>
              <Input
                value={beforeAfter.beforeImage?.alt || ""}
                onChange={(e) => updateBeforeImage("alt", e.target.value)}
                placeholder="Description de l'image"
              />
            </div>

            <div>
              <Label>Label (optionnel)</Label>
              <Input
                value={beforeAfter.beforeImage?.label || ""}
                onChange={(e) => updateBeforeImage("label", e.target.value)}
                placeholder="Avant"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Image "Après"</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label>URL de l'image</Label>
              <Input
                value={beforeAfter.afterImage?.url || ""}
                onChange={(e) => updateAfterImage("url", e.target.value)}
                placeholder="https://..."
              />
            </div>

            <div>
              <Label>Texte alternatif</Label>
              <Input
                value={beforeAfter.afterImage?.alt || ""}
                onChange={(e) => updateAfterImage("alt", e.target.value)}
                placeholder="Description de l'image"
              />
            </div>

            <div>
              <Label>Label (optionnel)</Label>
              <Input
                value={beforeAfter.afterImage?.label || ""}
                onChange={(e) => updateAfterImage("label", e.target.value)}
                placeholder="Après"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <Label htmlFor="orientation">Orientation</Label>
        <Select
          value={beforeAfter.orientation || "horizontal"}
          onValueChange={(value) => updateField("orientation", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="horizontal">Horizontale</SelectItem>
            <SelectItem value="vertical">Verticale</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="defaultPosition">Position par défaut ({beforeAfter.defaultPosition || 50}%)</Label>
        <Slider
          value={[beforeAfter.defaultPosition || 50]}
          onValueChange={(value) => updateField("defaultPosition", value[0])}
          min={0}
          max={100}
          step={5}
          className="mt-2"
        />
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="showLabels"
          checked={beforeAfter.showLabels ?? true}
          onCheckedChange={(checked) => updateField("showLabels", checked)}
        />
        <Label htmlFor="showLabels" className="cursor-pointer">
          Afficher les labels
        </Label>
      </div>
    </div>
  );
}

