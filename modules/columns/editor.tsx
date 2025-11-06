"use client";

import { ColumnsData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export function ColumnsEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const columns = data as ColumnsData;

  const updateField = (field: keyof ColumnsData, value: unknown) => {
    onChange({ ...columns, [field]: value });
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
          value={columns.columns}
          onChange={(e) => updateField("columns", parseInt(e.target.value) || 2)}
        />
      </div>

      <div>
        <Label htmlFor="gap">Espacement</Label>
        <Select
          value={columns.gap}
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
          id="equalHeight"
          checked={columns.equalHeight}
          onCheckedChange={(checked) => updateField("equalHeight", checked)}
        />
        <Label htmlFor="equalHeight" className="cursor-pointer">
          Hauteur égale
        </Label>
      </div>
    </div>
  );
}

