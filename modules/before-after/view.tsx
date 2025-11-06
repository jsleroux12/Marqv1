"use client";

import { BeforeAfterData } from "./schema";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function BeforeAfterView({ data }: { data: unknown }) {
  const beforeAfter = data as BeforeAfterData;
  const [position, setPosition] = useState(beforeAfter.defaultPosition || 50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  if (!beforeAfter.beforeImage?.url || !beforeAfter.afterImage?.url) {
    return (
      <section className="section-spacing container-custom">
        <div className="text-center text-muted-foreground py-12">
          Images avant/après non configurées
        </div>
      </section>
    );
  }

  const isHorizontal = beforeAfter.orientation === "horizontal";

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const newPosition = isHorizontal
      ? ((e.clientX - rect.left) / rect.width) * 100
      : ((e.clientY - rect.top) / rect.height) * 100;

    setPosition(Math.max(0, Math.min(100, newPosition)));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging]);

  return (
    <section className="section-spacing container-custom">
      {beforeAfter.heading && (
        <h2 className="mb-4 text-center text-3xl font-bold">{beforeAfter.heading}</h2>
      )}
      {beforeAfter.description && (
        <p className="mb-8 text-center text-muted-foreground">{beforeAfter.description}</p>
      )}
      <div
        ref={containerRef}
        className={cn(
          "relative overflow-hidden rounded-lg cursor-col-resize",
          isHorizontal ? "aspect-video" : "aspect-[3/4]"
        )}
        onMouseDown={handleMouseDown}
      >
        {/* Image "Après" (en arrière-plan) */}
        <div className="absolute inset-0">
          <Image
            src={beforeAfter.afterImage.url}
            alt={beforeAfter.afterImage.alt}
            fill
            className="object-cover"
          />
        </div>

        {/* Image "Avant" (avec masque) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            clipPath: isHorizontal
              ? `inset(0 ${100 - position}% 0 0)`
              : `inset(0 0 ${100 - position}% 0)`,
          }}
        >
          <Image
            src={beforeAfter.beforeImage.url}
            alt={beforeAfter.beforeImage.alt}
            fill
            className="object-cover"
          />
        </div>

        {/* Curseur de séparation */}
        <div
          className={cn(
            "absolute bg-white shadow-lg z-10",
            isHorizontal
              ? "top-0 bottom-0 w-1 cursor-col-resize"
              : "left-0 right-0 h-1 cursor-row-resize"
          )}
          style={{
            [isHorizontal ? "left" : "top"]: `${position}%`,
            transform: isHorizontal
              ? "translateX(-50%)"
              : "translateY(-50%)",
          }}
        >
          <div
            className={cn(
              "absolute bg-white rounded-full shadow-lg flex items-center justify-center",
              isHorizontal
                ? "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8"
                : "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8"
            )}
          >
            <div className={cn(
              "border-2 border-primary",
              isHorizontal ? "w-4 h-4" : "w-4 h-4 rotate-90"
            )}>
              <div className="w-full h-full flex items-center justify-center">
                <div className={cn(
                  "bg-primary",
                  isHorizontal ? "w-0.5 h-2" : "h-0.5 w-2"
                )} />
              </div>
            </div>
          </div>
        </div>

        {/* Labels */}
        {beforeAfter.showLabels && (
          <>
            <div
              className={cn(
                "absolute z-20 bg-black/60 text-white px-3 py-1 rounded text-sm font-semibold",
                isHorizontal
                  ? "top-4 left-4"
                  : "top-4 left-1/2 -translate-x-1/2"
              )}
            >
              {beforeAfter.beforeImage.label || "Avant"}
            </div>
            <div
              className={cn(
                "absolute z-20 bg-black/60 text-white px-3 py-1 rounded text-sm font-semibold",
                isHorizontal
                  ? "top-4 right-4"
                  : "bottom-4 left-1/2 -translate-x-1/2"
              )}
            >
              {beforeAfter.afterImage.label || "Après"}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

