"use client";

import { VideoBackgroundData } from "./schema";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function VideoBackgroundView({ data }: { data: unknown }) {
  const video = data as VideoBackgroundData;
  const [videoLoaded, setVideoLoaded] = useState(false);

  if (!video.videoUrl || video.videoUrl.trim() === "") {
    return (
      <section className="section-spacing container-custom">
        <div className="text-center text-muted-foreground py-12">
          Aucune vidéo configurée
        </div>
      </section>
    );
  }

  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Vidéo de fond */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay={video.autoplay ?? true}
        loop={video.loop ?? true}
        muted={video.muted ?? true}
        playsInline
        onLoadedData={() => setVideoLoaded(true)}
      >
        <source src={video.videoUrl} type="video/mp4" />
        Votre navigateur ne supporte pas la lecture de vidéos.
      </video>

      {/* Image de fallback */}
      {video.fallbackImage && !videoLoaded && (
        <div className="absolute inset-0 z-0">
          <Image
            src={video.fallbackImage}
            alt="Fallback"
            fill
            className="object-cover"
          />
        </div>
      )}

      {/* Overlay */}
      {video.overlay && (
        <div
          className="absolute inset-0 z-10 bg-black"
          style={{ opacity: (video.overlayOpacity || 50) / 100 }}
        />
      )}

      {/* Contenu */}
      <div className={cn(
        "relative z-20 container-custom py-20 flex flex-col",
        alignmentClasses[video.alignment || "center"]
      )}>
        {video.heading && (
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {video.heading}
          </h2>
        )}
        {video.subheading && (
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl">
            {video.subheading}
          </p>
        )}
        {video.cta && (
          <Button asChild size="lg" className="w-fit">
            <Link href={video.cta.href}>{video.cta.text}</Link>
          </Button>
        )}
      </div>
    </section>
  );
}

