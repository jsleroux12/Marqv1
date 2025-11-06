"use client";

import { SliderData } from "./schema";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SliderView({ data }: { data: unknown }) {
  const slider = data as SliderData;
  const [currentIndex, setCurrentIndex] = useState(0);
  const validSlides = slider.slides?.filter((slide) => slide.url && slide.url.trim() !== "") || [];

  useEffect(() => {
    if (!slider.autoplay || validSlides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % validSlides.length);
    }, slider.autoplayInterval || 5000);

    return () => clearInterval(interval);
  }, [slider.autoplay, slider.autoplayInterval, validSlides.length]);

  if (validSlides.length === 0) {
    return (
      <section className="section-spacing container-custom">
        <div className="text-center text-muted-foreground py-12">
          Aucune diapositive dans le slider
        </div>
      </section>
    );
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % validSlides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + validSlides.length) % validSlides.length);
  };

  return (
    <section className="section-spacing container-custom">
      {slider.heading && (
        <h2 className="mb-8 text-center text-3xl font-bold">{slider.heading}</h2>
      )}
      <div className="relative">
        <div className="relative aspect-video overflow-hidden rounded-lg">
          <Image
            src={validSlides[currentIndex].url}
            alt={validSlides[currentIndex].alt || `Slide ${currentIndex + 1}`}
            fill
            className="object-cover transition-opacity duration-500"
          />
          {(validSlides[currentIndex].title || validSlides[currentIndex].description) && (
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-8">
              <div className="text-white">
                {validSlides[currentIndex].title && (
                  <h3 className="text-2xl font-bold mb-2">{validSlides[currentIndex].title}</h3>
                )}
                {validSlides[currentIndex].description && (
                  <p className="text-lg">{validSlides[currentIndex].description}</p>
                )}
              </div>
            </div>
          )}
        </div>

        {slider.showArrows && validSlides.length > 1 && (
          <>
            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white"
              onClick={prevSlide}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white"
              onClick={nextSlide}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </>
        )}

        {slider.showDots && validSlides.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {validSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={cn(
                  "h-2 w-2 rounded-full transition-all",
                  index === currentIndex
                    ? "bg-white w-8"
                    : "bg-white/50 hover:bg-white/75"
                )}
                aria-label={`Aller à la diapositive ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

