import { RichTextData } from "./schema";

export function RichTextView({ data }: { data: unknown }) {
  const richText = data as RichTextData;

  // Extraire l'alignement si présent
  const alignmentMatch = richText.content.match(/style="text-align: ([^"]*)"/);
  const alignment = alignmentMatch ? alignmentMatch[1] : "left";
  const contentWithoutWrapper = richText.content.replace(
    /^<div style="text-align: [^"]*">(.*)<\/div>$/s,
    "$1"
  );
  const finalContent = alignmentMatch ? contentWithoutWrapper : richText.content;

  return (
    <section className="section-spacing container-custom">
      <div
        className="prose prose-lg mx-auto max-w-4xl dark:prose-invert"
        style={{ textAlign: alignment as "left" | "center" | "right" }}
        dangerouslySetInnerHTML={{ __html: finalContent }}
      />
    </section>
  );
}

