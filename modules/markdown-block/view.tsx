import { MarkdownBlockData } from "./schema";
import { cn } from "@/lib/utils";

export function MarkdownBlockView({ data }: { data: unknown }) {
  const markdown = data as MarkdownBlockData;

  const maxWidthClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    full: "max-w-full",
  };

  // Note: Pour un rendu Markdown complet, vous devriez utiliser une bibliothèque comme react-markdown
  // Pour l'instant, on affiche le contenu brut avec un style de base
  return (
    <section className="section-spacing container-custom">
      <div className={cn("mx-auto prose prose-lg dark:prose-invert", maxWidthClasses[markdown.maxWidth || "lg"])}>
        <div className="whitespace-pre-wrap">{markdown.content}</div>
      </div>
    </section>
  );
}

