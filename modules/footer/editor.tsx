"use client";

import type { FooterData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";

interface FooterEditorProps {
  data: unknown;
  onChange: (data: unknown) => void;
}

export function FooterEditor({ data, onChange }: FooterEditorProps) {
  const footer = data as FooterData;

  const updateField = (field: keyof FooterData, value: unknown) => {
    onChange({ ...footer, [field]: value });
  };

  const addColumn = () => {
    const columns = footer.columns || [];
    updateField("columns", [...columns, { title: "", links: [] }]);
  };

  const removeColumn = (index: number) => {
    const columns = footer.columns || [];
    updateField("columns", columns.filter((_, i) => i !== index));
  };

  const updateColumn = (index: number, field: "title", value: string) => {
    const columns = footer.columns || [];
    const updated = [...columns];
    updated[index] = { ...updated[index], [field]: value };
    updateField("columns", updated);
  };

  const addLink = (columnIndex: number) => {
    const columns = footer.columns || [];
    const updated = [...columns];
    updated[columnIndex].links = [...(updated[columnIndex].links || []), { label: "", href: "" }];
    updateField("columns", updated);
  };

  const removeLink = (columnIndex: number, linkIndex: number) => {
    const columns = footer.columns || [];
    const updated = [...columns];
    updated[columnIndex].links = updated[columnIndex].links.filter((_, i) => i !== linkIndex);
    updateField("columns", updated);
  };

  const updateLink = (columnIndex: number, linkIndex: number, field: "label" | "href", value: string) => {
    const columns = footer.columns || [];
    const updated = [...columns];
    const links = [...(updated[columnIndex].links || [])];
    links[linkIndex] = { ...links[linkIndex], [field]: value };
    updated[columnIndex] = { ...updated[columnIndex], links };
    updateField("columns", updated);
  };

  const addSocialLink = () => {
    const links = footer.socialLinks || [];
    updateField("socialLinks", [...links, { label: "", href: "" }]);
  };

  const removeSocialLink = (index: number) => {
    const links = footer.socialLinks || [];
    updateField("socialLinks", links.filter((_, i) => i !== index));
  };

  const updateSocialLink = (index: number, field: "label" | "href" | "icon", value: string) => {
    const links = footer.socialLinks || [];
    const updated = [...links];
    updated[index] = { ...updated[index], [field]: value };
    updateField("socialLinks", updated);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="logoText">Texte du logo</Label>
        <Input
          id="logoText"
          value={footer.logoText || ""}
          onChange={(e) => updateField("logoText", e.target.value)}
          placeholder="Mon Site"
        />
      </div>

      <div>
        <Label htmlFor="logo">URL du logo (optionnel)</Label>
        <Input
          id="logo"
          value={footer.logo || ""}
          onChange={(e) => updateField("logo", e.target.value || null)}
          placeholder="https://..."
        />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={footer.description || ""}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Description du site"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Colonnes</Label>
          <Button type="button" variant="outline" size="sm" onClick={addColumn}>
            <Plus className="h-4 w-4 mr-1" />
            Ajouter
          </Button>
        </div>
        {(footer.columns || []).map((column, columnIndex) => (
          <div key={columnIndex} className="border rounded-lg p-4 space-y-2">
            <div className="flex gap-2">
              <Input
                value={column.title}
                onChange={(e) => updateColumn(columnIndex, "title", e.target.value)}
                placeholder="Titre de la colonne"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeColumn(columnIndex)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-xs">Liens</Label>
                <Button type="button" variant="outline" size="sm" onClick={() => addLink(columnIndex)}>
                  <Plus className="h-3 w-3 mr-1" />
                </Button>
              </div>
              {column.links.map((link, linkIndex) => (
                <div key={linkIndex} className="flex gap-2">
                  <Input
                    value={link.label}
                    onChange={(e) => updateLink(columnIndex, linkIndex, "label", e.target.value)}
                    placeholder="Label"
                  />
                  <Input
                    value={link.href}
                    onChange={(e) => updateLink(columnIndex, linkIndex, "href", e.target.value)}
                    placeholder="/lien"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeLink(columnIndex, linkIndex)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Liens sociaux</Label>
          <Button type="button" variant="outline" size="sm" onClick={addSocialLink}>
            <Plus className="h-4 w-4 mr-1" />
            Ajouter
          </Button>
        </div>
        {(footer.socialLinks || []).map((link, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={link.label}
              onChange={(e) => updateSocialLink(index, "label", e.target.value)}
              placeholder="Label"
            />
            <Input
              value={link.href}
              onChange={(e) => updateSocialLink(index, "href", e.target.value)}
              placeholder="https://..."
            />
            <Input
              value={link.icon || ""}
              onChange={(e) => updateSocialLink(index, "icon", e.target.value)}
              placeholder="Icône (optionnel)"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => removeSocialLink(index)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      <div>
        <Label htmlFor="copyright">Copyright</Label>
        <Input
          id="copyright"
          value={footer.copyright || ""}
          onChange={(e) => updateField("copyright", e.target.value)}
          placeholder="© 2024 Mon Site"
        />
      </div>
    </div>
  );
}

