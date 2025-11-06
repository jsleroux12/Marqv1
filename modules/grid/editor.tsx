"use client";

import { GridData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export function GridEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const grid = data as GridData;

  const updateField = (field: keyof GridData, value: unknown) => {
    onChange({ ...grid, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="columns">Nombre de colonnes</Label>
        <Input
          id="columns"
          type="number"
          min="1"
          max="12"
          value={grid.columns}
          onChange={(e) => updateField("columns", parseInt(e.target.value) || 3)}
        />
      </div>

      <div>
        <Label htmlFor="rows">Nombre de lignes (optionnel)</Label>
        <Input
          id="rows"
          type="number"
          min="1"
          max="12"
          value={grid.rows || ""}
          onChange={(e) => updateField("rows", e.target.value ? parseInt(e.target.value) : undefined)}
          placeholder="Auto"
        />
      </div>

      <div>
        <Label htmlFor="gap">Espacement</Label>
        <Select
          value={grid.gap}
          onValueChange={(value) => updateField("gap", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Aucun</SelectItem>
            <SelectItem value="sm">Petit</SelectItem>
            <SelectItem value="md">Moyen</SelectItem>
            <SelectItem value="lg">Grand</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="autoRows"
          checked={grid.autoRows}
          onCheckedChange={(checked) => updateField("autoRows", checked)}
        />
        <Label htmlFor="autoRows" className="cursor-pointer">
          Lignes automatiques
        </Label>
      </div>
    </div>
  );
}

