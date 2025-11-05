import { ComponentType } from "react";
import { z } from "zod";

// Hero
import { HeroView } from "./hero/view";
import { HeroEditor } from "./hero/editor";
import { heroSchema } from "./hero/schema";

// Generic
import { GenericView } from "./generic/view";
import { GenericEditor } from "./generic/editor";

// Rich Text
import { RichTextView } from "./rich-text/view";
import { RichTextEditor } from "./rich-text/editor";
import { richTextSchema } from "./rich-text/schema";

// Image
import { ImageView } from "./image/view";
import { ImageEditor } from "./image/editor";
import { imageSchema } from "./image/schema";

// Gallery
import { GalleryView } from "./gallery/view";
import { GalleryEditor } from "./gallery/editor";
import { gallerySchema } from "./gallery/schema";

// Features
import { FeaturesView } from "./features/view";
import { FeaturesEditor } from "./features/editor";
import { featuresSchema } from "./features/schema";

// Testimonials
import { TestimonialsView } from "./testimonials/view";
import { TestimonialsEditor } from "./testimonials/editor";
import { testimonialsSchema } from "./testimonials/schema";

// CTA
import { CTAView } from "./cta/view";
import { CTAEditor } from "./cta/editor";
import { ctaSchema } from "./cta/schema";

// Pricing
import { PricingView } from "./pricing/view";
import { PricingEditor } from "./pricing/editor";
import { pricingSchema } from "./pricing/schema";

// FAQ
import { FAQView } from "./faq/view";
import { FAQEditor } from "./faq/editor";
import { faqSchema } from "./faq/schema";

// Contact Form
import { ContactFormView } from "./contact-form/view";
import { ContactFormEditor } from "./contact-form/editor";
import { contactFormSchema } from "./contact-form/schema";

export interface BlockDefinition {
  type: string;
  label: string;
  description: string;
  icon: string;
  View: ComponentType<{ data: unknown }>;
  Editor: ComponentType<{ data: unknown; onChange: (data: unknown) => void }>;
  schema: z.ZodSchema;
  defaultData: unknown;
}

export const blockRegistry: BlockDefinition[] = [
  {
    type: "hero",
    label: "Hero",
    description: "Grande bannière d'en-tête avec titre et CTA",
    icon: "layout",
    View: HeroView,
    Editor: HeroEditor,
    schema: heroSchema,
    defaultData: {
      heading: "Bienvenue",
      subheading: "Sous-titre accrocheur",
      // Par défaut, diriger le CTA principal vers la page d'inscription
      cta: { text: "Commencer", href: "/signup" },
      alignment: "center",
    },
  },
  {
    type: "rich-text",
    label: "Texte enrichi",
    description: "Éditeur de texte riche avec formatage (gras, italique, listes, liens, etc.)",
    icon: "text",
    View: RichTextView,
    Editor: RichTextEditor,
    schema: richTextSchema,
    defaultData: {
      content: "<p>Écrivez votre contenu riche ici avec du <strong>formatage</strong> et des <em>styles</em>.</p>",
    },
  },
  {
    type: "image",
    label: "Image",
    description: "Image unique avec légende",
    icon: "image",
    View: ImageView,
    Editor: ImageEditor,
    schema: imageSchema,
    defaultData: {
      url: "",
      alt: "",
      caption: "",
    },
  },
  {
    type: "gallery",
    label: "Galerie",
    description: "Grille d'images",
    icon: "images",
    View: GalleryView,
    Editor: GalleryEditor,
    schema: gallerySchema,
    defaultData: {
      heading: "Galerie",
      images: [],
      columns: 3,
    },
  },
  {
    type: "features",
    label: "Fonctionnalités",
    description: "Grille de fonctionnalités avec icônes",
    icon: "grid",
    View: FeaturesView,
    Editor: FeaturesEditor,
    schema: featuresSchema,
    defaultData: {
      heading: "Nos fonctionnalités",
      features: [],
    },
  },
  {
    type: "testimonials",
    label: "Témoignages",
    description: "Avis clients",
    icon: "message-square",
    View: TestimonialsView,
    Editor: TestimonialsEditor,
    schema: testimonialsSchema,
    defaultData: {
      heading: "Témoignages",
      testimonials: [],
    },
  },
  {
    type: "cta",
    label: "Call-to-Action",
    description: "Boutons d'appel à l'action",
    icon: "mouse-pointer",
    View: CTAView,
    Editor: CTAEditor,
    schema: ctaSchema,
    defaultData: {
      heading: "Prêt à commencer ?",
      description: "",
      primaryButton: { text: "C'est parti", href: "/signup" },
    },
  },
  {
    type: "pricing",
    label: "Tarifs",
    description: "Grille de tarifs",
    icon: "credit-card",
    View: PricingView,
    Editor: PricingEditor,
    schema: pricingSchema,
    defaultData: {
      heading: "Tarifs",
      plans: [],
    },
  },
  {
    type: "faq",
    label: "FAQ",
    description: "Questions fréquentes",
    icon: "help-circle",
    View: FAQView,
    Editor: FAQEditor,
    schema: faqSchema,
    defaultData: {
      heading: "Questions fréquentes",
      questions: [],
    },
  },
  {
    type: "contact-form",
    label: "Formulaire de contact",
    description: "Formulaire de contact simple",
    icon: "mail",
    View: ContactFormView,
    Editor: ContactFormEditor,
    schema: contactFormSchema,
    defaultData: {
      heading: "Contactez-nous",
      description: "",
      submitText: "Envoyer",
    },
  },
];

/**
 * Récupère la définition d'un bloc par son type
 * Peut chercher dans les blocs dynamiques si availableModules est fourni
 */
export function getBlockDefinition(
  type: string,
  availableModules: string[] = []
): BlockDefinition | undefined {
  // Chercher d'abord dans le registry statique
  const staticBlock = blockRegistry.find((block) => block.type === type);
  if (staticBlock) return staticBlock;

  // Si pas trouvé et qu'on a des modules disponibles, chercher dans les dynamiques
  if (availableModules.length > 0) {
    const allBlocks = getAllAvailableBlocks(availableModules);
    return allBlocks.find((block) => block.type === type);
  }

  return undefined;
}

/**
 * Récupère le composant View d'un bloc
 */
export function getBlockView(type: string, availableModules: string[] = []): ComponentType<{ data: unknown }> | null {
  const block = getBlockDefinition(type, availableModules);
  return block?.View || GenericView;
}

/**
 * Récupère le composant Editor d'un bloc
 */
export function getBlockEditor(
  type: string
): ComponentType<{ data: unknown; onChange: (data: unknown) => void }> | null {
  const block = getBlockDefinition(type);
  return block?.Editor || null;
}

/**
 * Génère des définitions de blocs dynamiques pour les modules disponibles
 * qui ne sont pas encore implémentés dans le registry
 */
export function generateDynamicBlocks(availableModules: string[]): BlockDefinition[] {
  const implementedTypes = new Set(blockRegistry.map((b) => b.type.toLowerCase()));
  
  // Mapping des noms de modules vers les types de blocs existants
  const moduleToTypeMap: Record<string, string> = {
    "Hero": "hero",
    "RichText": "rich-text",
    "Image": "image",
    "ImageGallery": "gallery",
    "Gallery": "gallery",
    "FeaturesGrid": "features",
    "Features": "features",
    "Testimonials": "testimonials",
    "CallToAction": "cta",
    "CTA": "cta",
    "PricingTable": "pricing",
    "Pricing": "pricing",
    "FAQ": "faq",
    "ContactForm": "contact-form",
  };
  
  return availableModules
    .filter((moduleName) => {
      // Vérifier si le module correspond à un type déjà implémenté
      const mappedType = moduleToTypeMap[moduleName];
      if (mappedType && implementedTypes.has(mappedType)) {
        return false; // Déjà implémenté, on ne l'inclut pas
      }
      // Sinon, normaliser le nom et vérifier
      const type = normalizeModuleName(moduleName);
      return !implementedTypes.has(type);
    })
    .map((moduleName) => {
      const type = normalizeModuleName(moduleName);
      return {
        type,
        label: moduleName,
        description: `Module ${moduleName} - À implémenter`,
        icon: "box",
        View: GenericView,
        Editor: GenericEditor,
        schema: z.any(),
        defaultData: {},
      };
    });
}

/**
 * Normalise un nom de module en type de bloc
 * Exemples: "Hero" -> "hero", "CallToAction" -> "call-to-action", "RichText" -> "rich-text"
 */
function normalizeModuleName(moduleName: string): string {
  return moduleName
    .replace(/([A-Z])/g, "-$1") // Ajouter un tiret avant les majuscules
    .toLowerCase()
    .replace(/^-/, "") // Retirer le tiret du début si présent
    .replace(/\s+/g, "-"); // Remplacer les espaces par des tirets
}

/**
 * Récupère tous les blocs disponibles (implémentés + dynamiques)
 */
export function getAllAvailableBlocks(availableModules: string[] = []): BlockDefinition[] {
  const dynamicBlocks = generateDynamicBlocks(availableModules);
  return [...blockRegistry, ...dynamicBlocks];
}

