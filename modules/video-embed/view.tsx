import { VideoEmbedData } from "./schema";
import { cn } from "@/lib/utils";

export function VideoEmbedView({ data }: { data: unknown }) {
  const video = data as VideoEmbedData;

  if (!video.url || video.url.trim() === "") {
    return (
      <section className="section-spacing container-custom">
        <div className="text-center text-muted-foreground py-12">
          Aucune vidéo configurée
        </div>
      </section>
    );
  }

  const aspectRatioClasses = {
    "16:9": "aspect-video",
    "4:3": "aspect-[4/3]",
    "1:1": "aspect-square",
  };

  // Extraire l'ID de la vidéo YouTube ou Vimeo
  const getEmbedUrl = (url: string) => {
    // YouTube
    const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const youtubeMatch = url.match(youtubeRegex);
    if (youtubeMatch) {
      const videoId = youtubeMatch[1];
      const params = new URLSearchParams();
      if (video.autoplay) params.append("autoplay", "1");
      if (video.loop) params.append("loop", "1");
      if (video.muted) params.append("mute", "1");
      if (!video.controls) params.append("controls", "0");
      return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
    }

    // Vimeo
    const vimeoRegex = /(?:vimeo\.com\/)(\d+)/;
    const vimeoMatch = url.match(vimeoRegex);
    if (vimeoMatch) {
      const videoId = vimeoMatch[1];
      const params = new URLSearchParams();
      if (video.autoplay) params.append("autoplay", "1");
      if (video.loop) params.append("loop", "1");
      if (video.muted) params.append("muted", "1");
      if (!video.controls) params.append("controls", "0");
      return `https://player.vimeo.com/video/${videoId}?${params.toString()}`;
    }

    // Autre URL (iframe direct)
    return url;
  };

  const embedUrl = getEmbedUrl(video.url);

  return (
    <section className="section-spacing container-custom">
      {video.title && (
        <h2 className="mb-4 text-center text-3xl font-bold">{video.title}</h2>
      )}
      {video.description && (
        <p className="mb-8 text-center text-muted-foreground">{video.description}</p>
      )}
      <div className={cn("relative overflow-hidden rounded-lg", aspectRatioClasses[video.aspectRatio || "16:9"])}>
        <iframe
          src={embedUrl}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={video.title || "Vidéo intégrée"}
        />
      </div>
    </section>
  );
}

