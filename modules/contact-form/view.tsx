"use client";

import { ContactFormData } from "./schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export function ContactFormView({ data }: { data: unknown }) {
  const form = data as ContactFormData;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simuler l'envoi (à remplacer par une vraie API)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="section-spacing container-custom">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold">Merci !</h2>
          <p className="text-lg text-muted-foreground">
            Votre message a été envoyé avec succès. Nous vous répondrons bientôt.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="section-spacing container-custom">
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-4 text-center text-3xl font-bold">{form.heading}</h2>
        {form.description && (
          <p className="mb-8 text-center text-muted-foreground">{form.description}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6" suppressHydrationWarning>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Nom</Label>
              <Input id="name" name="name" type="text" required />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required />
            </div>
          </div>

          <div>
            <Label htmlFor="subject">Sujet</Label>
            <Input id="subject" name="subject" type="text" required />
          </div>

          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" rows={6} required />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Envoi en cours..." : form.submitText}
          </Button>
        </form>
      </div>
    </section>
  );
}

