"use client";

import { useState, useRef } from "react";
import { RichTextData } from "./schema";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link as LinkIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Heading1,
  Heading2,
  Heading3,
  Code,
  Quote,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function RichTextEditor({
  data,
  onChange,
}: {
  data: unknown;
  onChange: (data: unknown) => void;
}) {
  const richText = data as RichTextData;
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [activeTab, setActiveTab] = useState<"visual" | "html">("visual");

  const insertAtCursor = (before: string, after: string = "") => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = richText.content.substring(start, end);
    const beforeText = richText.content.substring(0, start);
    const afterText = richText.content.substring(end);

    const newContent = beforeText + before + selectedText + after + afterText;
    onChange({ content: newContent });

    // Restaurer la position du curseur
    setTimeout(() => {
      textarea.focus();
      const newPosition = start + before.length + selectedText.length + after.length;
      textarea.setSelectionRange(newPosition, newPosition);
    }, 0);
  };

  const wrapSelection = (tag: string) => {
    insertAtCursor(`<${tag}>`, `</${tag}>`);
  };

  const insertHeading = (level: number) => {
    insertAtCursor(`<h${level}>`, `</h${level}>`);
  };

  const insertList = (ordered: boolean) => {
    const listTag = ordered ? "ol" : "ul";
    insertAtCursor(`<${listTag}>\n<li>`, `</li>\n</${listTag}>`);
  };

  const insertLink = () => {
    const url = prompt("Entrez l'URL du lien:");
    if (url) {
      const text = textareaRef.current?.selectionStart !== textareaRef.current?.selectionEnd
        ? richText.content.substring(
            textareaRef.current!.selectionStart,
            textareaRef.current!.selectionEnd
          )
        : "Lien";
      insertAtCursor(`<a href="${url}">${text}`, "</a>");
    }
  };

  const insertBlockquote = () => {
    insertAtCursor(`<blockquote>\n<p>`, `</p>\n</blockquote>`);
  };

  const toolbarButtons = [
    { icon: Heading1, label: "Titre 1", action: () => insertHeading(1) },
    { icon: Heading2, label: "Titre 2", action: () => insertHeading(2) },
    { icon: Heading3, label: "Titre 3", action: () => insertHeading(3) },
    { icon: Bold, label: "Gras", action: () => wrapSelection("strong") },
    { icon: Italic, label: "Italique", action: () => wrapSelection("em") },
    { icon: Underline, label: "Souligné", action: () => wrapSelection("u") },
    { icon: Code, label: "Code", action: () => wrapSelection("code") },
    { icon: List, label: "Liste à puces", action: () => insertList(false) },
    { icon: ListOrdered, label: "Liste numérotée", action: () => insertList(true) },
    { icon: Quote, label: "Citation", action: insertBlockquote },
    { icon: LinkIcon, label: "Lien", action: insertLink },
  ];

  const alignmentOptions = [
    { value: "left", icon: AlignLeft, label: "Gauche" },
    { value: "center", icon: AlignCenter, label: "Centre" },
    { value: "right", icon: AlignRight, label: "Droite" },
  ];

  const handleAlignmentChange = (alignment: string) => {
    const content = richText.content;
    // Si le contenu n'est pas déjà dans un div avec style, l'envelopper
    if (!content.includes('style="text-align:')) {
      const wrapped = `<div style="text-align: ${alignment}">${content}</div>`;
      onChange({ content: wrapped });
    } else {
      // Remplacer l'alignement existant
      const newContent = content.replace(
        /style="text-align: [^"]*"/,
        `style="text-align: ${alignment}"`
      );
      onChange({ content: newContent });
    }
  };

  const getCurrentAlignment = () => {
    const match = richText.content.match(/style="text-align: ([^"]*)"/);
    return match ? match[1] : "left";
  };

  return (
    <div className="space-y-4">
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "visual" | "html")}>
        <TabsList>
          <TabsTrigger value="visual">Visuel</TabsTrigger>
          <TabsTrigger value="html">HTML</TabsTrigger>
        </TabsList>

        <TabsContent value="visual" className="space-y-4">
          <div className="flex flex-wrap gap-2 rounded-lg border p-2">
            {toolbarButtons.map((btn, index) => {
              const Icon = btn.icon;
              return (
                <Button
                  key={index}
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={btn.action}
                  title={btn.label}
                >
                  <Icon className="h-4 w-4" />
                </Button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Label className="text-sm">Alignement:</Label>
            <div className="flex gap-1">
              {alignmentOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <Button
                    key={option.value}
                    type="button"
                    variant={getCurrentAlignment() === option.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleAlignmentChange(option.value)}
                    title={option.label}
                  >
                    <Icon className="h-4 w-4" />
                  </Button>
                );
              })}
            </div>
          </div>

          <div>
            <Label htmlFor="content-visual">Contenu</Label>
            <Textarea
              id="content-visual"
              ref={textareaRef}
              value={richText.content}
              onChange={(e) => onChange({ content: e.target.value })}
              placeholder="Écrivez votre contenu ici... Utilisez les boutons ci-dessus pour le formater."
              rows={15}
              className="font-mono text-sm"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Utilisez les boutons de formatage ci-dessus ou éditez directement le HTML dans l&apos;onglet HTML.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="html" className="space-y-4">
          <div>
            <Label htmlFor="content-html">Contenu HTML</Label>
            <Textarea
              id="content-html"
              value={richText.content}
              onChange={(e) => onChange({ content: e.target.value })}
              placeholder="<p>Votre contenu HTML ici...</p>"
              rows={15}
              className="font-mono text-sm"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Éditez directement le code HTML. Les balises HTML standard sont supportées (h1-h6, p, strong, em, ul, ol, a, etc.).
            </p>
          </div>
        </TabsContent>
      </Tabs>

      <div className="rounded-lg border bg-muted/50 p-4">
        <Label className="text-sm font-semibold">Aperçu</Label>
        <div
          className="prose prose-sm mt-2 max-w-none dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: richText.content || "<p><em>Aucun contenu</em></p>" }}
        />
      </div>
    </div>
  );
}
