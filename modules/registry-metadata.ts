import { z } from "zod";

/**
 * Métadonnées des blocs sans les composants client
 * Peut être utilisé dans les Server Components
 */
export interface BlockMetadata {
  type: string;
  label: string;
  description: string;
  icon: string;
  category?: string;
  defaultData: unknown;
}

export const blockMetadataRegistry: BlockMetadata[] = [
  {
    type: "hero",
    label: "Hero",
    description: "Grande bannière d'en-tête avec titre et CTA",
    icon: "layout",
    category: "Contenu",
    defaultData: {
      heading: "Bienvenue",
      subheading: "Sous-titre accrocheur",
      cta: { text: "Commencer", href: "/signup" },
      alignment: "center",
    },
  },
  {
    type: "rich-text",
    label: "Texte enrichi",
    description: "Éditeur de texte riche avec formatage (gras, italique, listes, liens, etc.)",
    icon: "text",
    category: "Contenu",
    defaultData: {
      content: "<p>Écrivez votre contenu riche ici avec du <strong>formatage</strong> et des <em>styles</em>.</p>",
    },
  },
  {
    type: "image",
    label: "Image",
    description: "Image unique avec légende",
    icon: "image",
    category: "Visuel & média",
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
    category: "Visuel & média",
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
    category: "Marketing",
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
    category: "Marketing",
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
    category: "Marketing",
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
    category: "Marketing",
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
    category: "Formulaires",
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
    category: "Formulaires",
    defaultData: {
      heading: "Contactez-nous",
      description: "",
      submitText: "Envoyer",
    },
  },
  {
    type: "header",
    label: "En-tête",
    description: "En-tête de navigation avec logo et menu",
    icon: "navigation",
    category: "Navigation",
    defaultData: {
      logoText: "Mon Site",
      navigation: [],
      sticky: true,
      transparent: false,
    },
  },
  {
    type: "footer",
    label: "Pied de page",
    description: "Pied de page avec liens et informations",
    icon: "footer",
    category: "Navigation",
    defaultData: {
      logoText: "Mon Site",
      description: "",
      columns: [],
      socialLinks: [],
      copyright: "",
    },
  },
  {
    type: "section",
    label: "Section",
    description: "Conteneur de section avec espacement et fond",
    icon: "square",
    category: "Layout",
    defaultData: {
      padding: "md",
      background: "none",
      maxWidth: "full",
      alignment: "left",
    },
  },
  {
    type: "container",
    label: "Conteneur",
    description: "Conteneur avec largeur maximale et espacement",
    icon: "box",
    category: "Layout",
    defaultData: {
      maxWidth: "xl",
      padding: "md",
      alignment: "left",
    },
  },
  {
    type: "columns",
    label: "Colonnes",
    description: "Grille de colonnes avec espacement configurable",
    icon: "columns",
    category: "Layout",
    defaultData: {
      columns: 2,
      gap: "md",
      equalHeight: false,
    },
  },
  {
    type: "split",
    label: "Split",
    description: "Division en deux colonnes avec ratio configurable",
    icon: "split",
    category: "Layout",
    defaultData: {
      ratio: "50-50",
      gap: "md",
      reverse: false,
    },
  },
  {
    type: "grid",
    label: "Grille",
    description: "Grille flexible avec colonnes et lignes",
    icon: "grid",
    category: "Layout",
    defaultData: {
      columns: 3,
      gap: "md",
      autoRows: true,
    },
  },
  {
    type: "spacer",
    label: "Espaceur",
    description: "Espace vertical pour la mise en page",
    icon: "minimize",
    category: "Layout",
    defaultData: {
      height: "md",
    },
  },
  {
    type: "divider",
    label: "Séparateur",
    description: "Ligne de séparation horizontale",
    icon: "minus",
    category: "Layout",
    defaultData: {
      style: "solid",
      thickness: "medium",
      spacing: "md",
    },
  },
  {
    type: "card",
    label: "Carte",
    description: "Carte avec titre, description, image et CTA",
    icon: "credit-card",
    category: "Autres",
    defaultData: {
      title: "",
      description: "",
      variant: "default",
    },
  },
  {
    type: "banner",
    label: "Bannière",
    description: "Bannière d'alerte ou d'information",
    icon: "alert-circle",
    category: "Autres",
    defaultData: {
      text: "Bannière d'information",
      variant: "default",
      dismissible: false,
    },
  },
  {
    type: "text-block",
    label: "Bloc de texte",
    description: "Bloc de texte simple avec formatage",
    icon: "file-text",
    category: "Contenu",
    defaultData: {
      text: "Votre texte ici...",
      alignment: "left",
      size: "md",
      color: "default",
      maxWidth: "full",
    },
  },
  {
    type: "title-subtitle",
    label: "Titre et sous-titre",
    description: "Titre avec sous-titre optionnel",
    icon: "type",
    category: "Contenu",
    defaultData: {
      title: "Votre titre",
      subtitle: "",
      alignment: "center",
      titleSize: "xl",
      spacing: "md",
    },
  },
  {
    type: "highlight-text",
    label: "Texte en surbrillance",
    description: "Texte mis en évidence avec couleur",
    icon: "highlighter",
    category: "Contenu",
    defaultData: {
      text: "Texte important",
      highlightColor: "yellow",
      variant: "background",
      alignment: "left",
    },
  },
  {
    type: "markdown-block",
    label: "Bloc Markdown",
    description: "Contenu formaté en Markdown",
    icon: "code",
    category: "Contenu",
    defaultData: {
      content: "# Titre\n\nVotre contenu Markdown ici...",
      maxWidth: "lg",
    },
  },
  {
    type: "quote",
    label: "Citation",
    description: "Citation avec auteur optionnel",
    icon: "quote",
    category: "Contenu",
    defaultData: {
      quote: "Votre citation ici...",
      author: "",
      alignment: "center",
      variant: "default",
      size: "md",
    },
  },
  {
    type: "callout",
    label: "Encadré",
    description: "Encadré d'information, d'avertissement ou d'alerte",
    icon: "info",
    category: "Contenu",
    defaultData: {
      title: "",
      content: "Votre message ici...",
      variant: "info",
      icon: "",
    },
  },
  {
    type: "typo-showcase",
    label: "Vitrine typographique",
    description: "Présentation des styles de texte",
    icon: "palette",
    category: "Contenu",
    defaultData: {
      heading: "Exemple de titre",
      paragraph: "",
      showAllSizes: false,
      alignment: "left",
    },
  },
  {
    type: "feature-list",
    label: "Liste de fonctionnalités",
    description: "Liste de fonctionnalités avec icônes",
    icon: "list",
    category: "Marketing",
    defaultData: {
      heading: "",
      description: "",
      features: [],
      layout: "list",
      columns: 2,
    },
  },
  {
    type: "benefits",
    label: "Bénéfices",
    description: "Liste de bénéfices avec icônes",
    icon: "sparkles",
    category: "Marketing",
    defaultData: {
      heading: "Nos avantages",
      description: "",
      benefits: [],
      columns: "3",
    },
  },
  {
    type: "badges",
    label: "Badges",
    description: "Collection de badges avec différents styles",
    icon: "award",
    category: "Marketing",
    defaultData: {
      heading: "",
      badges: [],
      alignment: "center",
    },
  },
  {
    type: "stats",
    label: "Statistiques",
    description: "Affichage de statistiques avec icônes",
    icon: "bar-chart",
    category: "Marketing",
    defaultData: {
      heading: "Nos statistiques",
      description: "",
      stats: [],
      columns: "4",
    },
  },
  {
    type: "countdown",
    label: "Compte à rebours",
    description: "Compte à rebours jusqu'à une date cible",
    icon: "clock",
    category: "Marketing",
    defaultData: {
      heading: "Compte à rebours",
      description: "",
      targetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      showDays: true,
      showHours: true,
      showMinutes: true,
      showSeconds: true,
    },
  },
  {
    type: "usp-row",
    label: "Points de vente uniques",
    description: "Liste de points de vente uniques (USP)",
    icon: "star",
    category: "Marketing",
    defaultData: {
      heading: "Pourquoi nous choisir ?",
      usps: [],
      columns: "3",
    },
  },
  {
    type: "value-prop",
    label: "Proposition de valeur",
    description: "Proposition de valeur avec image et CTA",
    icon: "target",
    category: "Marketing",
    defaultData: {
      heading: "Votre proposition de valeur",
      subheading: "",
      description: "",
      image: "",
      cta: { text: "En savoir plus", href: "/contact" },
      alignment: "left",
    },
  },
  {
    type: "slider",
    label: "Slider",
    description: "Carrousel d'images avec navigation",
    icon: "image",
    category: "Visuel & média",
    defaultData: {
      heading: "",
      slides: [],
      autoplay: true,
      autoplayInterval: 5000,
      showArrows: true,
      showDots: true,
    },
  },
  {
    type: "video-embed",
    label: "Vidéo intégrée",
    description: "Intégration de vidéo YouTube ou Vimeo",
    icon: "video",
    category: "Visuel & média",
    defaultData: {
      url: "",
      title: "",
      description: "",
      aspectRatio: "16:9",
      autoplay: false,
      loop: false,
      muted: false,
      controls: true,
    },
  },
  {
    type: "video-background",
    label: "Vidéo de fond",
    description: "Section avec vidéo en arrière-plan",
    icon: "film",
    category: "Visuel & média",
    defaultData: {
      videoUrl: "",
      fallbackImage: "",
      heading: "",
      subheading: "",
      cta: { text: "En savoir plus", href: "/contact" },
      overlay: true,
      overlayOpacity: 50,
      autoplay: true,
      loop: true,
      muted: true,
      alignment: "center",
    },
  },
  {
    type: "media-text",
    label: "Média et texte",
    description: "Section avec média (image/vidéo) et texte côte à côte",
    icon: "layout",
    category: "Visuel & média",
    defaultData: {
      heading: "",
      description: "",
      media: {
        type: "image",
        url: "",
        alt: "",
      },
      text: "<p>Votre texte ici...</p>",
      layout: "media-left",
      alignment: "left",
      cta: { text: "En savoir plus", href: "/contact" },
    },
  },
  {
    type: "logo-grid",
    label: "Grille de logos",
    description: "Grille de logos d'entreprises ou partenaires",
    icon: "grid",
    category: "Visuel & média",
    defaultData: {
      heading: "Nos partenaires",
      description: "",
      logos: [],
      columns: "4",
      grayscale: false,
      hoverEffect: true,
    },
  },
  {
    type: "avatar-group",
    label: "Groupe d'avatars",
    description: "Groupe d'avatars avec noms et rôles",
    icon: "users",
    category: "Visuel & média",
    defaultData: {
      heading: "Notre équipe",
      description: "",
      avatars: [],
      columns: "4",
      size: "md",
      showNames: true,
      showRoles: false,
    },
  },
  {
    type: "before-after",
    label: "Avant/Après",
    description: "Comparaison avant/après avec curseur interactif",
    icon: "maximize-2",
    category: "Visuel & média",
    defaultData: {
      heading: "",
      description: "",
      beforeImage: {
        url: "",
        alt: "",
        label: "Avant",
      },
      afterImage: {
        url: "",
        alt: "",
        label: "Après",
      },
      orientation: "horizontal",
      defaultPosition: 50,
      showLabels: true,
    },
  },
];

/**
 * Normalise un nom de module en type de bloc
 */
function normalizeModuleName(moduleName: string): string {
  return moduleName
    .replace(/([A-Z])/g, "-$1")
    .toLowerCase()
    .replace(/^-/, "")
    .replace(/\s+/g, "-");
}

/**
 * Génère des définitions de blocs dynamiques pour les modules disponibles
 * qui ne sont pas encore implémentés dans le registry
 */
export function generateDynamicBlocksMetadata(availableModules: string[]): BlockMetadata[] {
  const implementedTypes = new Set(blockMetadataRegistry.map((b) => b.type.toLowerCase()));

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
    "Header": "header",
    "Footer": "footer",
    "Section": "section",
    "Container": "container",
    "Columns": "columns",
    "Split": "split",
    "Grid": "grid",
    "Spacer": "spacer",
    "Divider": "divider",
    "Card": "card",
    "Banner": "banner",
    "TextBlock": "text-block",
    "TitleSubtitle": "title-subtitle",
    "HighlightText": "highlight-text",
    "MarkdownBlock": "markdown-block",
    "Quote": "quote",
    "Callout": "callout",
    "TypoShowcase": "typo-showcase",
    "FeatureList": "feature-list",
    "Benefits": "benefits",
    "Badges": "badges",
    "Stats": "stats",
    "Countdown": "countdown",
    "USPRow": "usp-row",
    "ValueProp": "value-prop",
  };

  return availableModules
    .filter((moduleName) => {
      const mappedType = moduleToTypeMap[moduleName];
      if (mappedType && implementedTypes.has(mappedType)) {
        return false;
      }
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
        defaultData: {},
      };
    });
}

/**
 * Récupère uniquement les métadonnées des blocs (sans les composants)
 * Utile pour les Server Components qui n'ont pas besoin des composants Editor/View
 */
export function getAllAvailableBlocksMetadata(availableModules: string[] = []): BlockMetadata[] {
  const dynamicBlocks = generateDynamicBlocksMetadata(availableModules);
  return [...blockMetadataRegistry, ...dynamicBlocks];
}

