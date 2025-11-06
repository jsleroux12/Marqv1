"use client";

import { LogoGridData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function LogoGridEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const logoGrid = data as LogoGridData;

  const updateField = (field: keyof LogoGridData, value: unknown) => {
    onChange({ ...logoGrid, [field]: value });
  };

  const addLogo = () => {
    const newLogos = [
      ...(logoGrid.logos || []),
      { url: "", alt: "", name: "", href: "" },
    ];
    updateField("logos", newLogos);
  };

  const removeLogo = (index: number) => {
    const newLogos = logoGrid.logos?.filter((_, i) => i !== index) || [];
    updateField("logos", newLogos);
  };

  const updateLogo = (index: number, field: string, value: string) => {
    const newLogos = [...(logoGrid.logos || [])];
    newLogos[index] = { ...newLogos[index], [field]: value };
    updateField("logos", newLogos);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre (optionnel)</Label>
        <Input
          id="heading"
          value={logoGrid.heading || ""}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Titre de la grille de logos"
        />
      </div>

      <div>
        <Label htmlFor="description">Description (optionnel)</Label>
        <Textarea
          id="description"
          value={logoGrid.description || ""}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Description de la grille de logos"
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Logos</Label>
          <Button type="button" variant="outline" size="sm" onClick={addLogo}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un logo
          </Button>
        </div>

        <div className="space-y-4">
          {logoGrid.logos?.map((logo, index) => (
            <Card key={index}>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Logo {index + 1}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeLogo(index)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>

                <div>
                  <Label>URL de l'image</Label>
                  <Input
                    value={logo.url}
                    onChange={(e) => updateLogo(index, "url", e.target.value)}
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <Label>Texte alternatif</Label>
                  <Input
                    value={logo.alt}
                    onChange={(e) => updateLogo(index, "alt", e.target.value)}
                    placeholder="Description du logo"
                  />
                </div>

                <div>
                  <Label>Nom (optionnel)</Label>
                  <Input
                    value={logo.name || ""}
                    onChange={(e) => updateLogo(index, "name", e.target.value)}
                    placeholder="Nom de l'entreprise"
                  />
                </div>

                <div>
                  <Label>Lien (optionnel)</Label>
                  <Input
                    value={logo.href || ""}
                    onChange={(e) => updateLogo(index, "href", e.target.value)}
                    placeholder="https://..."
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <Label htmlFor="columns">Nombre de colonnes</Label>
        <Select
          value={logoGrid.columns || "4"}
          onValueChange={(value) => updateField("columns", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2">2 colonnes</SelectItem>
            <SelectItem value="3">3 colonnes</SelectItem>
            <SelectItem value="4">4 colonnes</SelectItem>
            <SelectItem value="5">5 colonnes</SelectItem>
            <SelectItem value="6">6 colonnes</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="grayscale"
            checked={logoGrid.grayscale ?? false}
            onCheckedChange={(checked) => updateField("grayscale", checked)}
          />
          <Label htmlFor="grayscale" className="cursor-pointer">
            Afficher en niveaux de gris par défaut
          </Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="hoverEffect"
            checked={logoGrid.hoverEffect ?? true}
            onCheckedChange={(checked) => updateField("hoverEffect", checked)}
          />
          <Label htmlFor="hoverEffect" className="cursor-pointer">
            Effet au survol
          </Label>
        </div>
      </div>
    </div>
  );
}

