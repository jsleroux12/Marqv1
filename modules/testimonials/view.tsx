import { TestimonialsData } from "./schema";
import Image from "next/image";

export function TestimonialsView({ data }: { data: unknown }) {
  const testimonials = data as TestimonialsData;

  return (
    <section className="section-spacing container-custom bg-muted/50">
      {testimonials.heading && (
        <h2 className="mb-12 text-center text-3xl font-bold">{testimonials.heading}</h2>
      )}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.testimonials.map((testimonial, index) => (
          <div key={index} className="rounded-lg bg-background p-6 shadow-sm">
            <p className="mb-4 italic text-muted-foreground">&ldquo;{testimonial.quote}&rdquo;</p>
            <div className="flex items-center gap-3">
              {testimonial.image && (
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <Image src={testimonial.image} alt={testimonial.author} fill className="object-cover" />
                </div>
              )}
              <div>
                <div className="font-semibold">{testimonial.author}</div>
                {testimonial.role && (
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

