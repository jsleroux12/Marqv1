"use client";

import { FAQData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";

export function FAQEditor({ data, onChange }: { data: unknown; onChange: (data: unknown) => void }) {
  const faq = data as FAQData;

  const updateField = (field: keyof FAQData, value: unknown) => {
    onChange({ ...faq, [field]: value });
  };

  const addQuestion = () => {
    updateField("questions", [...faq.questions, { question: "", answer: "" }]);
  };

  const removeQuestion = (index: number) => {
    updateField(
      "questions",
      faq.questions.filter((_, i) => i !== index)
    );
  };

  const updateQuestion = (index: number, field: "question" | "answer", value: string) => {
    const updated = [...faq.questions];
    updated[index] = { ...updated[index], [field]: value };
    updateField("questions", updated);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre (optionnel)</Label>
        <Input
          id="heading"
          value={faq.heading || ""}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Questions fréquentes"
        />
      </div>

      <div className="space-y-3">
        <Label>Questions</Label>
        {faq.questions.map((item, index) => (
          <div key={index} className="rounded-lg border p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">Question {index + 1}</span>
              <Button variant="ghost" size="icon" onClick={() => removeQuestion(index)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2">
              <Input
                value={item.question}
                onChange={(e) => updateQuestion(index, "question", e.target.value)}
                placeholder="Question"
              />
              <Textarea
                value={item.answer}
                onChange={(e) => updateQuestion(index, "answer", e.target.value)}
                placeholder="Réponse"
                rows={3}
              />
            </div>
          </div>
        ))}
        <Button type="button" variant="outline" onClick={addQuestion} className="w-full">
          <Plus className="mr-2 h-4 w-4" />
          Ajouter une question
        </Button>
      </div>
    </div>
  );
}

