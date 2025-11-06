"use client";

import { CountdownData } from "./schema";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

export function CountdownEditor({
  data,
  onChange,
}: {
  data: unknown;
  onChange: (data: unknown) => void;
}) {
  const countdown = data as CountdownData;

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre</Label>
        <Input
          id="heading"
          value={countdown.heading || ""}
          onChange={(e) => onChange({ ...countdown, heading: e.target.value })}
          placeholder="Compte à rebours"
        />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={countdown.description || ""}
          onChange={(e) => onChange({ ...countdown, description: e.target.value })}
          placeholder="Description..."
          rows={2}
        />
      </div>

      <div>
        <Label htmlFor="targetDate">Date cible</Label>
        <Input
          id="targetDate"
          type="datetime-local"
          value={countdown.targetDate ? new Date(countdown.targetDate).toISOString().slice(0, 16) : ""}
          onChange={(e) => onChange({ ...countdown, targetDate: new Date(e.target.value).toISOString() })}
        />
      </div>

      <div className="space-y-2">
        <Label>Afficher</Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="showDays"
              checked={countdown.showDays !== false}
              onCheckedChange={(checked) => onChange({ ...countdown, showDays: !!checked })}
            />
            <Label htmlFor="showDays" className="font-normal">Jours</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="showHours"
              checked={countdown.showHours !== false}
              onCheckedChange={(checked) => onChange({ ...countdown, showHours: !!checked })}
            />
            <Label htmlFor="showHours" className="font-normal">Heures</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="showMinutes"
              checked={countdown.showMinutes !== false}
              onCheckedChange={(checked) => onChange({ ...countdown, showMinutes: !!checked })}
            />
            <Label htmlFor="showMinutes" className="font-normal">Minutes</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="showSeconds"
              checked={countdown.showSeconds !== false}
              onCheckedChange={(checked) => onChange({ ...countdown, showSeconds: !!checked })}
            />
            <Label htmlFor="showSeconds" className="font-normal">Secondes</Label>
          </div>
        </div>
      </div>
    </div>
  );
}

