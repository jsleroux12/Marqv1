"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Copy, Check } from "lucide-react";

interface BlockEditorProps {
  blockType: string;
  defaultData: unknown;
}

export function BlockEditor({ blockType, defaultData }: BlockEditorProps) {
  const [jsonData, setJsonData] = useState(
    JSON.stringify(defaultData, null, 2)
  );
  const [isValid, setIsValid] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleJsonChange = (value: string) => {
    setJsonData(value);
    try {
      JSON.parse(value);
      setIsValid(true);
    } catch {
      setIsValid(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonData);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label>JSON des données par défaut</Label>
        <Button variant="ghost" size="sm" onClick={handleCopy}>
          {copied ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              Copié
            </>
          ) : (
            <>
              <Copy className="mr-2 h-4 w-4" />
              Copier
            </>
          )}
        </Button>
      </div>
      <Textarea
        value={jsonData}
        onChange={(e) => handleJsonChange(e.target.value)}
        className={`font-mono text-xs ${!isValid ? "border-destructive" : ""}`}
        rows={12}
        placeholder='{"key": "value"}'
      />
      {!isValid && (
        <p className="text-sm text-destructive">JSON invalide</p>
      )}
      <p className="text-xs text-muted-foreground">
        Note: Les modifications ici ne sont pas sauvegardées. Ceci est uniquement à des fins de visualisation.
      </p>
    </div>
  );
}

