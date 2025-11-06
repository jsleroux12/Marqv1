"use client";

import { MarkdownBlockData } from "./schema";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function MarkdownBlockEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const markdown = data as MarkdownBlockData;

  const updateField = (field: keyof MarkdownBlockData, value: unknown) => {
    onChange({ ...markdown, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="content">Contenu Markdown</Label>
        <Textarea
          id="content"
          value={markdown.content}
          onChange={(e) => updateField("content", e.target.value)}
          placeholder="# Titre&#10;&#10;Votre contenu Markdown ici..."
          rows={10}
          className="font-mono text-sm"
        />
        <p className="text-xs text-muted-foreground mt-1">
          Utilisez la syntaxe Markdown pour formater votre contenu
        </p>
      </div>

      <div>
        <Label htmlFor="maxWidth">Largeur maximale</Label>
        <Select
          value={markdown.maxWidth}
          onValueChange={(value) => updateField("maxWidth", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sm">Petit</SelectItem>
            <SelectItem value="md">Moyen</SelectItem>
            <SelectItem value="lg">Grand</SelectItem>
            <SelectItem value="xl">Très grand</SelectItem>
            <SelectItem value="full">Plein</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

