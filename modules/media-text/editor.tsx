"use client";

import { MediaTextData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function MediaTextEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const mediaText = data as MediaTextData;

  const updateField = (field: keyof MediaTextData, value: unknown) => {
    onChange({ ...mediaText, [field]: value });
  };

  const updateMedia = (field: string, value: unknown) => {
    onChange({
      ...mediaText,
      media: {
        ...mediaText.media,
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
          value={mediaText.heading || ""}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Titre de la section"
        />
      </div>

      <div>
        <Label htmlFor="description">Description (optionnel)</Label>
        <Textarea
          id="description"
          value={mediaText.description || ""}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Description courte"
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <Label>Média</Label>
        <div>
          <Label htmlFor="mediaType">Type de média</Label>
          <Select
            value={mediaText.media?.type || "image"}
            onValueChange={(value) => updateMedia("type", value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="image">Image</SelectItem>
              <SelectItem value="video">Vidéo</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="mediaUrl">URL du média</Label>
          <Input
            id="mediaUrl"
            value={mediaText.media?.url || ""}
            onChange={(e) => updateMedia("url", e.target.value)}
            placeholder="https://..."
          />
        </div>

        {mediaText.media?.type === "image" && (
          <div>
            <Label htmlFor="mediaAlt">Texte alternatif</Label>
            <Input
              id="mediaAlt"
              value={mediaText.media?.alt || ""}
              onChange={(e) => updateMedia("alt", e.target.value)}
              placeholder="Description de l'image"
            />
          </div>
        )}
      </div>

      <div>
        <Label htmlFor="text">Texte</Label>
        <Tabs defaultValue="visual" className="w-full">
          <TabsList>
            <TabsTrigger value="visual">Visuel</TabsTrigger>
            <TabsTrigger value="html">HTML</TabsTrigger>
          </TabsList>
          <TabsContent value="visual">
            <Textarea
              id="text"
              value={mediaText.text}
              onChange={(e) => updateField("text", e.target.value)}
              placeholder="Votre texte ici..."
              rows={6}
            />
          </TabsContent>
          <TabsContent value="html">
            <Textarea
              id="text"
              value={mediaText.text}
              onChange={(e) => updateField("text", e.target.value)}
              placeholder="<p>Votre HTML ici...</p>"
              rows={6}
              className="font-mono text-sm"
            />
          </TabsContent>
        </Tabs>
      </div>

      <div>
        <Label htmlFor="layout">Mise en page</Label>
        <Select
          value={mediaText.layout || "media-left"}
          onValueChange={(value) => updateField("layout", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="media-left">Média à gauche</SelectItem>
            <SelectItem value="media-right">Média à droite</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="alignment">Alignement du texte</Label>
        <Select
          value={mediaText.alignment || "left"}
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

      <div className="space-y-2">
        <Label>Call-to-Action (optionnel)</Label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="ctaText">Texte du bouton</Label>
            <Input
              id="ctaText"
              value={mediaText.cta?.text || ""}
              onChange={(e) => updateField("cta", { ...mediaText.cta, text: e.target.value, href: mediaText.cta?.href || "/" })}
              placeholder="En savoir plus"
            />
          </div>
          <div>
            <Label htmlFor="ctaHref">Lien</Label>
            <Input
              id="ctaHref"
              value={mediaText.cta?.href || ""}
              onChange={(e) => updateField("cta", { ...mediaText.cta, text: mediaText.cta?.text || "", href: e.target.value })}
              placeholder="/contact"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

