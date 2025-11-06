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

// Header
import { HeaderView } from "./header/view";
import { HeaderEditor } from "./header/editor";
import { headerSchema } from "./header/schema";

// Footer
import { FooterView } from "./footer/view";
import { FooterEditor } from "./footer/editor";
import { footerSchema } from "./footer/schema";

// Section
import { SectionView } from "./section/view";
import { SectionEditor } from "./section/editor";
import { sectionSchema } from "./section/schema";

// Container
import { ContainerView } from "./container/view";
import { ContainerEditor } from "./container/editor";
import { containerSchema } from "./container/schema";

// Columns
import { ColumnsView } from "./columns/view";
import { ColumnsEditor } from "./columns/editor";
import { columnsSchema } from "./columns/schema";

// Split
import { SplitView } from "./split/view";
import { SplitEditor } from "./split/editor";
import { splitSchema } from "./split/schema";

// Grid
import { GridView } from "./grid/view";
import { GridEditor } from "./grid/editor";
import { gridSchema } from "./grid/schema";

// Spacer
import { SpacerView } from "./spacer/view";
import { SpacerEditor } from "./spacer/editor";
import { spacerSchema } from "./spacer/schema";

// Divider
import { DividerView } from "./divider/view";
import { DividerEditor } from "./divider/editor";
import { dividerSchema } from "./divider/schema";

// Card
import { CardView } from "./card/view";
import { CardEditor } from "./card/editor";
import { cardSchema } from "./card/schema";

// Banner
import { BannerView } from "./banner/view";
import { BannerEditor } from "./banner/editor";
import { bannerSchema } from "./banner/schema";

// Text Block
import { TextBlockView } from "./text-block/view";
import { TextBlockEditor } from "./text-block/editor";
import { textBlockSchema } from "./text-block/schema";

// Title Subtitle
import { TitleSubtitleView } from "./title-subtitle/view";
import { TitleSubtitleEditor } from "./title-subtitle/editor";
import { titleSubtitleSchema } from "./title-subtitle/schema";

// Highlight Text
import { HighlightTextView } from "./highlight-text/view";
import { HighlightTextEditor } from "./highlight-text/editor";
import { highlightTextSchema } from "./highlight-text/schema";

// Markdown Block
import { MarkdownBlockView } from "./markdown-block/view";
import { MarkdownBlockEditor } from "./markdown-block/editor";
import { markdownBlockSchema } from "./markdown-block/schema";

// Quote
import { QuoteView } from "./quote/view";
import { QuoteEditor } from "./quote/editor";
import { quoteSchema } from "./quote/schema";

// Callout
import { CalloutView } from "./callout/view";
import { CalloutEditor } from "./callout/editor";
import { calloutSchema } from "./callout/schema";

// Typo Showcase
import { TypoShowcaseView } from "./typo-showcase/view";
import { TypoShowcaseEditor } from "./typo-showcase/editor";
import { typoShowcaseSchema } from "./typo-showcase/schema";

// Feature List
import { FeatureListView } from "./feature-list/view";
import { FeatureListEditor } from "./feature-list/editor";
import { featureListSchema } from "./feature-list/schema";

// Benefits
import { BenefitsView } from "./benefits/view";
import { BenefitsEditor } from "./benefits/editor";
import { benefitsSchema } from "./benefits/schema";

// Badges
import { BadgesView } from "./badges/view";
import { BadgesEditor } from "./badges/editor";
import { badgesSchema } from "./badges/schema";

// Stats
import { StatsView } from "./stats/view";
import { StatsEditor } from "./stats/editor";
import { statsSchema } from "./stats/schema";

// Countdown
import { CountdownView } from "./countdown/view";
import { CountdownEditor } from "./countdown/editor";
import { countdownSchema } from "./countdown/schema";

// USP Row
import { USPRowView } from "./usp-row/view";
import { USPRowEditor } from "./usp-row/editor";
import { uspRowSchema } from "./usp-row/schema";

// Value Prop
import { ValuePropView } from "./value-prop/view";
import { ValuePropEditor } from "./value-prop/editor";
import { valuePropSchema } from "./value-prop/schema";

// Slider
import { SliderView } from "./slider/view";
import { SliderEditor } from "./slider/editor";
import { sliderSchema } from "./slider/schema";

// Video Embed
import { VideoEmbedView } from "./video-embed/view";
import { VideoEmbedEditor } from "./video-embed/editor";
import { videoEmbedSchema } from "./video-embed/schema";

// Video Background
import { VideoBackgroundView } from "./video-background/view";
import { VideoBackgroundEditor } from "./video-background/editor";
import { videoBackgroundSchema } from "./video-background/schema";

// Media Text
import { MediaTextView } from "./media-text/view";
import { MediaTextEditor } from "./media-text/editor";
import { mediaTextSchema } from "./media-text/schema";

// Logo Grid
import { LogoGridView } from "./logo-grid/view";
import { LogoGridEditor } from "./logo-grid/editor";
import { logoGridSchema } from "./logo-grid/schema";

// Avatar Group
import { AvatarGroupView } from "./avatar-group/view";
import { AvatarGroupEditor } from "./avatar-group/editor";
import { avatarGroupSchema } from "./avatar-group/schema";

// Before After
import { BeforeAfterView } from "./before-after/view";
import { BeforeAfterEditor } from "./before-after/editor";
import { beforeAfterSchema } from "./before-after/schema";

export interface BlockDefinition {
  type: string;
  label: string;
  description: string;
  icon: string;
  category?: string;
  View: ComponentType<{ data: unknown }>;
  Editor: ComponentType<{ data: unknown; onChange: (data: unknown) => void }>;
  schema: z.ZodSchema;
  defaultData: unknown;
}

export interface BlockMetadata {
  type: string;
  label: string;
  description: string;
  icon: string;
  defaultData: unknown;
}

export const blockRegistry: BlockDefinition[] = [
  {
    type: "hero",
    label: "Hero",
    description: "Grande bannière d'en-tête avec titre et CTA",
    icon: "layout",
    category: "Contenu",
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
    category: "Contenu",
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
    category: "Visuel & média",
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
    category: "Visuel & média",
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
    category: "Marketing",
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
    category: "Marketing",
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
    category: "Marketing",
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
    category: "Marketing",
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
    category: "Formulaires",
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
    category: "Formulaires",
    View: ContactFormView,
    Editor: ContactFormEditor,
    schema: contactFormSchema,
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
    View: HeaderView,
    Editor: HeaderEditor,
    schema: headerSchema,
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
    View: FooterView,
    Editor: FooterEditor,
    schema: footerSchema,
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
    View: SectionView,
    Editor: SectionEditor,
    schema: sectionSchema,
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
    View: ContainerView,
    Editor: ContainerEditor,
    schema: containerSchema,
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
    View: ColumnsView,
    Editor: ColumnsEditor,
    schema: columnsSchema,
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
    View: SplitView,
    Editor: SplitEditor,
    schema: splitSchema,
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
    View: GridView,
    Editor: GridEditor,
    schema: gridSchema,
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
    View: SpacerView,
    Editor: SpacerEditor,
    schema: spacerSchema,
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
    View: DividerView,
    Editor: DividerEditor,
    schema: dividerSchema,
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
    View: CardView,
    Editor: CardEditor,
    schema: cardSchema,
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
    View: BannerView,
    Editor: BannerEditor,
    schema: bannerSchema,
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
    View: TextBlockView,
    Editor: TextBlockEditor,
    schema: textBlockSchema,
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
    View: TitleSubtitleView,
    Editor: TitleSubtitleEditor,
    schema: titleSubtitleSchema,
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
    View: HighlightTextView,
    Editor: HighlightTextEditor,
    schema: highlightTextSchema,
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
    View: MarkdownBlockView,
    Editor: MarkdownBlockEditor,
    schema: markdownBlockSchema,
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
    View: QuoteView,
    Editor: QuoteEditor,
    schema: quoteSchema,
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
    View: CalloutView,
    Editor: CalloutEditor,
    schema: calloutSchema,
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
    View: TypoShowcaseView,
    Editor: TypoShowcaseEditor,
    schema: typoShowcaseSchema,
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
    View: FeatureListView,
    Editor: FeatureListEditor,
    schema: featureListSchema,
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
    View: BenefitsView,
    Editor: BenefitsEditor,
    schema: benefitsSchema,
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
    View: BadgesView,
    Editor: BadgesEditor,
    schema: badgesSchema,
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
    View: StatsView,
    Editor: StatsEditor,
    schema: statsSchema,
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
    View: CountdownView,
    Editor: CountdownEditor,
    schema: countdownSchema,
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
    View: USPRowView,
    Editor: USPRowEditor,
    schema: uspRowSchema,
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
    View: ValuePropView,
    Editor: ValuePropEditor,
    schema: valuePropSchema,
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
    View: SliderView,
    Editor: SliderEditor,
    schema: sliderSchema,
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
    View: VideoEmbedView,
    Editor: VideoEmbedEditor,
    schema: videoEmbedSchema,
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
    View: VideoBackgroundView,
    Editor: VideoBackgroundEditor,
    schema: videoBackgroundSchema,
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
    View: MediaTextView,
    Editor: MediaTextEditor,
    schema: mediaTextSchema,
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
    View: LogoGridView,
    Editor: LogoGridEditor,
    schema: logoGridSchema,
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
    View: AvatarGroupView,
    Editor: AvatarGroupEditor,
    schema: avatarGroupSchema,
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
    View: BeforeAfterView,
    Editor: BeforeAfterEditor,
    schema: beforeAfterSchema,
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

// getAllAvailableBlocksMetadata est maintenant dans registry-metadata.ts
// pour éviter d'importer les composants client dans les Server Components

