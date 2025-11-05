"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function GenericEditor({
  data,
  onChange,
}: {
  data: unknown;
  onChange: (data: unknown) => void;
}) {
  const [jsonData, setJsonData] = useState(() =>
    JSON.stringify(data, null, 2)
  );
  const [isValid, setIsValid] = useState(true);

  const handleChange = (value: string) => {
    setJsonData(value);
    try {
      const parsed = JSON.parse(value);
      setIsValid(true);
      onChange(parsed);
    } catch {
      setIsValid(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <Label>Données JSON</Label>
        <Textarea
          value={jsonData}
          onChange={(e) => handleChange(e.target.value)}
          className={`mt-2 font-mono text-xs ${!isValid ? "border-destructive" : ""}`}
          rows={12}
          placeholder='{"key": "value"}'
        />
        {!isValid && (
          <p className="mt-1 text-sm text-destructive">JSON invalide</p>
        )}
      </div>
      <p className="text-xs text-muted-foreground">
        Ce bloc est générique. Les données sont stockées en JSON brut.
      </p>
    </div>
  );
}

