"use client";

import { TestimonialsData } from "./schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";

export function TestimonialsEditor({
  data,
  onChange,
}: {
  data: unknown;
  onChange: (data: unknown) => void;
}) {
  const testimonials = data as TestimonialsData;

  const updateField = (field: keyof TestimonialsData, value: unknown) => {
    onChange({ ...testimonials, [field]: value });
  };

  const addTestimonial = () => {
    updateField("testimonials", [
      ...testimonials.testimonials,
      { quote: "", author: "", role: "", image: "" },
    ]);
  };

  const removeTestimonial = (index: number) => {
    updateField(
      "testimonials",
      testimonials.testimonials.filter((_, i) => i !== index)
    );
  };

  const updateTestimonial = (
    index: number,
    field: "quote" | "author" | "role" | "image",
    value: string
  ) => {
    const updated = [...testimonials.testimonials];
    updated[index] = { ...updated[index], [field]: value };
    updateField("testimonials", updated);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="heading">Titre (optionnel)</Label>
        <Input
          id="heading"
          value={testimonials.heading || ""}
          onChange={(e) => updateField("heading", e.target.value)}
          placeholder="Témoignages"
        />
      </div>

      <div className="space-y-3">
        <Label>Témoignages</Label>
        {testimonials.testimonials.map((testimonial, index) => (
          <div key={index} className="rounded-lg border p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">Témoignage {index + 1}</span>
              <Button variant="ghost" size="icon" onClick={() => removeTestimonial(index)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2">
              <Textarea
                value={testimonial.quote}
                onChange={(e) => updateTestimonial(index, "quote", e.target.value)}
                placeholder="Citation"
                rows={3}
              />
              <Input
                value={testimonial.author}
                onChange={(e) => updateTestimonial(index, "author", e.target.value)}
                placeholder="Nom de l'auteur"
              />
              <Input
                value={testimonial.role || ""}
                onChange={(e) => updateTestimonial(index, "role", e.target.value)}
                placeholder="Fonction (optionnel)"
              />
              <Input
                value={testimonial.image || ""}
                onChange={(e) => updateTestimonial(index, "image", e.target.value)}
                placeholder="URL photo (optionnel)"
              />
            </div>
          </div>
        ))}
        <Button type="button" variant="outline" onClick={addTestimonial} className="w-full">
          <Plus className="mr-2 h-4 w-4" />
          Ajouter un témoignage
        </Button>
      </div>
    </div>
  );
}

