"use client";

import { VideoEmbedData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export function VideoEmbedEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const video = data as VideoEmbedData;

  const updateField = (field: keyof VideoEmbedData, value: unknown) => {
    onChange({ ...video, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="url">URL de la vidéo (YouTube, Vimeo, etc.)</Label>
        <Input
          id="url"
          value={video.url}
          onChange={(e) => updateField("url", e.target.value)}
          placeholder="https://www.youtube.com/watch?v=..."
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Supporte YouTube et Vimeo
        </p>
      </div>

      <div>
        <Label htmlFor="title">Titre (optionnel)</Label>
        <Input
          id="title"
          value={video.title || ""}
          onChange={(e) => updateField("title", e.target.value)}
          placeholder="Titre de la vidéo"
        />
      </div>

      <div>
        <Label htmlFor="description">Description (optionnel)</Label>
        <Textarea
          id="description"
          value={video.description || ""}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Description de la vidéo"
          rows={3}
        />
      </div>

      <div>
        <Label htmlFor="aspectRatio">Ratio d'aspect</Label>
        <Select
          value={video.aspectRatio || "16:9"}
          onValueChange={(value) => updateField("aspectRatio", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="16:9">16:9 (Large)</SelectItem>
            <SelectItem value="4:3">4:3 (Standard)</SelectItem>
            <SelectItem value="1:1">1:1 (Carré)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="autoplay"
            checked={video.autoplay ?? false}
            onCheckedChange={(checked) => updateField("autoplay", checked)}
          />
          <Label htmlFor="autoplay" className="cursor-pointer">
            Lecture automatique
          </Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="loop"
            checked={video.loop ?? false}
            onCheckedChange={(checked) => updateField("loop", checked)}
          />
          <Label htmlFor="loop" className="cursor-pointer">
            Lecture en boucle
          </Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="muted"
            checked={video.muted ?? false}
            onCheckedChange={(checked) => updateField("muted", checked)}
          />
          <Label htmlFor="muted" className="cursor-pointer">
            Muet par défaut
          </Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="controls"
            checked={video.controls ?? true}
            onCheckedChange={(checked) => updateField("controls", checked)}
          />
          <Label htmlFor="controls" className="cursor-pointer">
            Afficher les contrôles
          </Label>
        </div>
      </div>
    </div>
  );
}

