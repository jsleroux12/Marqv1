"use client";

import { AvatarGroupData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function AvatarGroupEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const avatarGroup = data as AvatarGroupData;

  const updateField = (field: keyof AvatarGroupData, value: unknown) => {
    onChange({ ...avatarGroup, [field]: value });
  };

  const addAvatar = () => {
    const newAvatars = [
      ...(avatarGroup.avatars || []),
      { url: "", alt: "", name: "", role: "", href: "" },
    ];
    updateField("avatars", newAvatars);
  };

  const removeAvatar = (index: number) => {
    const newAvatars = avatarGroup.avatars?.filter((_, i) => i !== index) || [];
    updateField("avatars", newAvatars);
  };

  const updateAvatar = (index: number, field: string, value: string) => {
    const newAvatars = [...(avatarGroup.avatars || [])];
    newAvatars[index] = { ...newAvatars[index], [field]: value };
    updateField("avatars", newAvatars);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre (optionnel)</Label>
        <Input
          id="heading"
          value={avatarGroup.heading || ""}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Titre du groupe d'avatars"
        />
      </div>

      <div>
        <Label htmlFor="description">Description (optionnel)</Label>
        <Textarea
          id="description"
          value={avatarGroup.description || ""}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Description du groupe d'avatars"
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Avatars</Label>
          <Button type="button" variant="outline" size="sm" onClick={addAvatar}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un avatar
          </Button>
        </div>

        <div className="space-y-4">
          {avatarGroup.avatars?.map((avatar, index) => (
            <Card key={index}>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Avatar {index + 1}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeAvatar(index)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>

                <div>
                  <Label>URL de l'image</Label>
                  <Input
                    value={avatar.url}
                    onChange={(e) => updateAvatar(index, "url", e.target.value)}
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <Label>Texte alternatif</Label>
                  <Input
                    value={avatar.alt}
                    onChange={(e) => updateAvatar(index, "alt", e.target.value)}
                    placeholder="Description de l'avatar"
                  />
                </div>

                <div>
                  <Label>Nom (optionnel)</Label>
                  <Input
                    value={avatar.name || ""}
                    onChange={(e) => updateAvatar(index, "name", e.target.value)}
                    placeholder="Nom de la personne"
                  />
                </div>

                <div>
                  <Label>Rôle (optionnel)</Label>
                  <Input
                    value={avatar.role || ""}
                    onChange={(e) => updateAvatar(index, "role", e.target.value)}
                    placeholder="Rôle ou fonction"
                  />
                </div>

                <div>
                  <Label>Lien (optionnel)</Label>
                  <Input
                    value={avatar.href || ""}
                    onChange={(e) => updateAvatar(index, "href", e.target.value)}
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
          value={avatarGroup.columns || "4"}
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

      <div>
        <Label htmlFor="size">Taille</Label>
        <Select
          value={avatarGroup.size || "md"}
          onValueChange={(value) => updateField("size", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sm">Petite</SelectItem>
            <SelectItem value="md">Moyenne</SelectItem>
            <SelectItem value="lg">Grande</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="showNames"
            checked={avatarGroup.showNames ?? true}
            onCheckedChange={(checked) => updateField("showNames", checked)}
          />
          <Label htmlFor="showNames" className="cursor-pointer">
            Afficher les noms
          </Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="showRoles"
            checked={avatarGroup.showRoles ?? false}
            onCheckedChange={(checked) => updateField("showRoles", checked)}
          />
          <Label htmlFor="showRoles" className="cursor-pointer">
            Afficher les rôles
          </Label>
        </div>
      </div>
    </div>
  );
}

