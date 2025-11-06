"use client";

import { VideoBackgroundData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";

export function VideoBackgroundEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const video = data as VideoBackgroundData;

  const updateField = (field: keyof VideoBackgroundData, value: unknown) => {
    onChange({ ...video, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="videoUrl">URL de la vidéo</Label>
        <Input
          id="videoUrl"
          value={video.videoUrl}
          onChange={(e) => updateField("videoUrl", e.target.value)}
          placeholder="https://..."
        />
      </div>

      <div>
        <Label htmlFor="fallbackImage">Image de fallback (optionnel)</Label>
        <Input
          id="fallbackImage"
          value={video.fallbackImage || ""}
          onChange={(e) => updateField("fallbackImage", e.target.value)}
          placeholder="https://..."
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Image affichée pendant le chargement de la vidéo
        </p>
      </div>

      <div>
        <Label htmlFor="heading">Titre (optionnel)</Label>
        <Input
          id="heading"
          value={video.heading || ""}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Titre principal"
        />
      </div>

      <div>
        <Label htmlFor="subheading">Sous-titre (optionnel)</Label>
        <Textarea
          id="subheading"
          value={video.subheading || ""}
          onChange={(e) => updateField("subheading", e.target.value)}
          placeholder="Sous-titre"
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <Label>Call-to-Action (optionnel)</Label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="ctaText">Texte du bouton</Label>
            <Input
              id="ctaText"
              value={video.cta?.text || ""}
              onChange={(e) => updateField("cta", { ...video.cta, text: e.target.value, href: video.cta?.href || "/" })}
              placeholder="En savoir plus"
            />
          </div>
          <div>
            <Label htmlFor="ctaHref">Lien</Label>
            <Input
              id="ctaHref"
              value={video.cta?.href || ""}
              onChange={(e) => updateField("cta", { ...video.cta, text: video.cta?.text || "", href: e.target.value })}
              placeholder="/contact"
            />
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="alignment">Alignement</Label>
        <Select
          value={video.alignment || "center"}
          onValueChange={(value) => updateField("alignment", value)}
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

      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="overlay"
            checked={video.overlay ?? true}
            onCheckedChange={(checked) => updateField("overlay", checked)}
          />
          <Label htmlFor="overlay" className="cursor-pointer">
            Afficher un overlay
          </Label>
        </div>

        {video.overlay && (
          <div>
            <Label htmlFor="overlayOpacity">Opacité de l'overlay ({video.overlayOpacity || 50}%)</Label>
            <Slider
              value={[video.overlayOpacity || 50]}
              onValueChange={(value) => updateField("overlayOpacity", value[0])}
              min={0}
              max={100}
              step={5}
              className="mt-2"
            />
          </div>
        )}

        <div className="flex items-center space-x-2">
          <Checkbox
            id="autoplay"
            checked={video.autoplay ?? true}
            onCheckedChange={(checked) => updateField("autoplay", checked)}
          />
          <Label htmlFor="autoplay" className="cursor-pointer">
            Lecture automatique
          </Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="loop"
            checked={video.loop ?? true}
            onCheckedChange={(checked) => updateField("loop", checked)}
          />
          <Label htmlFor="loop" className="cursor-pointer">
            Lecture en boucle
          </Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="muted"
            checked={video.muted ?? true}
            onCheckedChange={(checked) => updateField("muted", checked)}
          />
          <Label htmlFor="muted" className="cursor-pointer">
            Muet par défaut
          </Label>
        </div>
      </div>
    </div>
  );
}

