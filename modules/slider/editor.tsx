"use client";

import { SliderData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function SliderEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const slider = data as SliderData;

  const updateField = (field: keyof SliderData, value: unknown) => {
    onChange({ ...slider, [field]: value });
  };

  const addSlide = () => {
    const newSlides = [
      ...(slider.slides || []),
      { url: "", alt: "", title: "", description: "" },
    ];
    updateField("slides", newSlides);
  };

  const removeSlide = (index: number) => {
    const newSlides = slider.slides?.filter((_, i) => i !== index) || [];
    updateField("slides", newSlides);
  };

  const updateSlide = (index: number, field: string, value: string) => {
    const newSlides = [...(slider.slides || [])];
    newSlides[index] = { ...newSlides[index], [field]: value };
    updateField("slides", newSlides);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre (optionnel)</Label>
        <Input
          id="heading"
          value={slider.heading || ""}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Titre du slider"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Diapositives</Label>
          <Button type="button" variant="outline" size="sm" onClick={addSlide}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter une diapositive
          </Button>
        </div>

        <div className="space-y-4">
          {slider.slides?.map((slide, index) => (
            <Card key={index}>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Diapositive {index + 1}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeSlide(index)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>

                <div>
                  <Label>URL de l'image</Label>
                  <Input
                    value={slide.url}
                    onChange={(e) => updateSlide(index, "url", e.target.value)}
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <Label>Texte alternatif</Label>
                  <Input
                    value={slide.alt}
                    onChange={(e) => updateSlide(index, "alt", e.target.value)}
                    placeholder="Description de l'image"
                  />
                </div>

                <div>
                  <Label>Titre (optionnel)</Label>
                  <Input
                    value={slide.title || ""}
                    onChange={(e) => updateSlide(index, "title", e.target.value)}
                    placeholder="Titre de la diapositive"
                  />
                </div>

                <div>
                  <Label>Description (optionnel)</Label>
                  <Textarea
                    value={slide.description || ""}
                    onChange={(e) => updateSlide(index, "description", e.target.value)}
                    placeholder="Description de la diapositive"
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="autoplay"
            checked={slider.autoplay ?? true}
            onCheckedChange={(checked) => updateField("autoplay", checked)}
          />
          <Label htmlFor="autoplay" className="cursor-pointer">
            Lecture automatique
          </Label>
        </div>

        {slider.autoplay && (
          <div>
            <Label htmlFor="autoplayInterval">Intervalle de lecture automatique (ms)</Label>
            <Input
              id="autoplayInterval"
              type="number"
              value={slider.autoplayInterval || 5000}
              onChange={(e) => updateField("autoplayInterval", parseInt(e.target.value) || 5000)}
              min={1000}
              step={1000}
            />
          </div>
        )}

        <div className="flex items-center space-x-2">
          <Checkbox
            id="showArrows"
            checked={slider.showArrows ?? true}
            onCheckedChange={(checked) => updateField("showArrows", checked)}
          />
          <Label htmlFor="showArrows" className="cursor-pointer">
            Afficher les flèches de navigation
          </Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="showDots"
            checked={slider.showDots ?? true}
            onCheckedChange={(checked) => updateField("showDots", checked)}
          />
          <Label htmlFor="showDots" className="cursor-pointer">
            Afficher les points de navigation
          </Label>
        </div>
      </div>
    </div>
  );
}

