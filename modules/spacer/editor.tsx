"use client";

import { SpacerData } from "./schema";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function SpacerEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const spacer = data as SpacerData;

  const updateField = (field: keyof SpacerData, value: unknown) => {
    onChange({ ...spacer, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="height">Hauteur</Label>
        <Select
          value={spacer.height}
          onValueChange={(value) => updateField("height", value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sm">Petit</SelectItem>
            <SelectItem value="md">Moyen</SelectItem>
            <SelectItem value="lg">Grand</SelectItem>
            <SelectItem value="xl">Très grand</SelectItem>
            <SelectItem value="2xl">Extra large</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

