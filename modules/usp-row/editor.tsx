"use client";

import { USPRowData } from "./schema";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";

export function USPRowEditor({
  data,
  onChange,
}: {
  data: unknown;
  onChange: (data: unknown) => void;
}) {
  const usp = data as USPRowData;

  const addUSP = () => {
    onChange({
      ...usp,
      usps: [
        ...(usp.usps || []),
        { icon: "check", title: "", description: "" },
      ],
    });
  };

  const updateUSP = (index: number, field: string, value: string) => {
    const updated = [...(usp.usps || [])];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...usp, usps: updated });
  };

  const removeUSP = (index: number) => {
    const updated = [...(usp.usps || [])];
    updated.splice(index, 1);
    onChange({ ...usp, usps: updated });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre</Label>
        <Input
          id="heading"
          value={usp.heading || ""}
          onChange={(e) => onChange({ ...usp, heading: e.target.value })}
          placeholder="Pourquoi nous choisir ?"
        />
      </div>

      <div>
        <Label htmlFor="columns">Nombre de colonnes</Label>
        <Select
          value={usp.columns || "3"}
          onValueChange={(value) => onChange({ ...usp, columns: value as "2" | "3" | "4" })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2">2 colonnes</SelectItem>
            <SelectItem value="3">3 colonnes</SelectItem>
            <SelectItem value="4">4 colonnes</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>Points de vente uniques</Label>
          <Button type="button" size="sm" onClick={addUSP}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un point
          </Button>
        </div>

        {usp.usps?.map((item, index) => (
          <div key={index} className="rounded-lg border p-4 space-y-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Point {index + 1}</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeUSP(index)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div>
              <Label htmlFor={`icon-${index}`}>Icône</Label>
              <Input
                id={`icon-${index}`}
                value={item.icon || ""}
                onChange={(e) => updateUSP(index, "icon", e.target.value)}
                placeholder="check, star, award, etc."
              />
            </div>

            <div>
              <Label htmlFor={`title-${index}`}>Titre</Label>
              <Input
                id={`title-${index}`}
                value={item.title}
                onChange={(e) => updateUSP(index, "title", e.target.value)}
                placeholder="Point de vente unique"
              />
            </div>

            <div>
              <Label htmlFor={`description-${index}`}>Description (optionnel)</Label>
              <Textarea
                id={`description-${index}`}
                value={item.description || ""}
                onChange={(e) => updateUSP(index, "description", e.target.value)}
                placeholder="Description..."
                rows={2}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

