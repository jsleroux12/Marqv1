"use client";

import { SplitData } from "./schema";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export function SplitEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const split = data as SplitData;

  const updateField = (field: keyof SplitData, value: unknown) => {
    onChange({ ...split, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="ratio">Ratio</Label>
        <Select
          value={split.ratio}
          onValueChange={(value) => updateField("ratio", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="50-50">50% - 50%</SelectItem>
            <SelectItem value="33-67">33% - 67%</SelectItem>
            <SelectItem value="67-33">67% - 33%</SelectItem>
            <SelectItem value="25-75">25% - 75%</SelectItem>
            <SelectItem value="75-25">75% - 25%</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="gap">Espacement</Label>
        <Select
          value={split.gap}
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
          id="reverse"
          checked={split.reverse}
          onCheckedChange={(checked) => updateField("reverse", checked)}
        />
        <Label htmlFor="reverse" className="cursor-pointer">
          Inverser l'ordre sur mobile
        </Label>
      </div>
    </div>
  );
}

