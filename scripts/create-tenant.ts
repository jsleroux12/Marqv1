import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const slug = process.argv[2];
  const name = process.argv[3] || slug;

  if (!slug) {
    console.error("Usage: npx tsx scripts/create-tenant.ts <slug> [name]");
    console.error('Exemple: npx tsx scripts/create-tenant.ts maison "Ma Maison"');
    process.exit(1);
  }

  // Vérifier si le tenant existe déjà
  const existingTenant = await prisma.tenant.findUnique({
    where: { slug },
  });

  if (existingTenant) {
    console.log(`✅ Le tenant avec le slug "${slug}" existe déjà`);
    console.log(`   Tenant name: ${existingTenant.name}`);
    console.log(`   Tenant id: ${existingTenant.id}`);
    process.exit(0);
  }

  // Définir tous les modules disponibles
  const modules = [
    // 🧱 Modules de base (blocs structurants)
    "Hero",
    "Header",
    "Footer",
    "Section",
    "Container",
    "Columns",
    "Split",
    "Grid",
    "Spacer",
    "Divider",
    "Card",
    "Banner",

    // 📝 Contenu & texte
    "RichText",
    "TextBlock",
    "TitleSubtitle",
    "HighlightText",
    "MarkdownBlock",
    "TypoShowcase",
    "Quote",
    "Callout",
    "FeatureList",

    // 🧩 Composants marketing
    "CallToAction",
    "PricingTable",
    "Testimonials",
    "FeaturesGrid",
    "Benefits",
    "Badges",
    "Stats",
    "Countdown",
    "USPRow",
    "ValueProp",

    // 🎨 Visuel & média
    "Image",
    "ImageGallery",
    "Slider",
    "VideoEmbed",
    "VideoBackground",
    "MediaText",
    "LogoGrid",
    "AvatarGroup",
    "BeforeAfter",

    // 🔍 Navigation & UI
    "Navbar",
    "Breadcrumbs",
    "Tabs",
    "Accordion",
    "Stepper",
    "Pagination",
    "SidebarMenu",

    // 📬 Formulaires & leads
    "ContactForm",
    "NewsletterSignup",
    "LeadMagnet",
    "SurveyForm",
    "AppointmentBooking",
    "QuoteRequest",

    // 🛒 E-commerce
    "ProductGrid",
    "ProductCard",
    "FeaturedProduct",
    "ProductHero",
    "CheckoutSummary",
    "CartStatus",
    "Reviews",
    "UpsellBlock",

    // 🌐 Social & intégrations
    "SocialLinks",
    "SocialFeed",
    "InstagramFeed",
    "TikTokFeed",
    "MapEmbed",
    "CalendarEmbed",
    "ChatWidget",
    "FAQ",

    // 🏷️ Branding client / white-label
    "BrandHeader",
    "BrandFooter",
    "BrandPalette",
    "BrandTypography",
    "LegalLinks",
    "CookieBanner",
    "TrustLogos",

    // 📊 Données & analytics
    "KPIBlock",
    "KPIGrid",
    "Chart",
    "GrowthPlot",
    "Timeline",
    "Roadmap",

    // 🧠 SEO & structure
    "SitemapLinks",
    "RichSnippet",
    "FAQsSchema",
    "ArticleSEO",
    "MetadataEditor",

    // 📰 Blog / contenu long
    "ArticleList",
    "ArticleCard",
    "HighlightedPost",
    "AuthorCard",
    "RelatedArticles",
    "TableOfContents",

    // ✨ Motion & effets
    "ParallaxSection",
    "AnimatedCounter",
    "FadeInBlock",
    "ScrollReveal",
    "HoverEffect",

    // 🧬 Blocs "Premium" (upsell)
    "PricingComparison",
    "TestimonialCarousel",
    "DynamicFAQ",
    "DynamicTabs",
    "MultiStepForm",
    "GeoLocator",
    "DynamicAvailability",

    // ⚙️ Modules "Dev"
    "CustomCode",
    "ScriptInjector",
    "StyleInjector",
    "WebhookTrigger",
    "ApiDataBlock",

    // 🔧 Modules système
    "MaintenanceMode",
    "TermsAndPrivacy",
    "GDPRBlock",
    "CookieConsent",
    "StatusMessage",

    // 🎤 Modules orientés business/service
    "ServicesGrid",
    "ServiceCard",
    "IndustriesGrid",
    "TeamMembers",
    "JobBoard",
    "CaseStudies",
    "Partners",

    // ⚠️ Modules "édition rapide" (facilite la prod)
    "QuickHero",
    "QuickFeatures",
    "QuickContact",
    "QuickCTA",
    "QuickMap",
    "QuickPricing",

    // 🧩 Modules premium lucratifs (forfait upsell)
    "BookingCalendar",
    "QuotationBuilder",
    "TestimonialsCarousel",
    "LiveChatIntegration",
    "AIAssistantBlock",
    "CustomerPortalShortcut",

    // BONUS : Noms stylés "productisés"
    "HeroPrime",
    "UltraGallery",
    "SmartTestimonials",
    "OmniPricing",
    "FlexContact",
    "NovaCTA",
    "VistaFeatures",
    "EchoSlider",
    "AtlasMap",
    "QuantumMetrics",
  ];

  // Créer un tenant avec tous les modules disponibles
  console.log(`\n📦 Création du tenant avec ${modules.length} modules disponibles...`);

  const tenant = await prisma.tenant.create({
    data: {
      slug,
      name,
      theme: {
        colors: {
          primary: "220 90% 56%",
          secondary: "280 70% 60%",
          neutral: "220 13% 46%",
          accent: "38 92% 50%",
        },
        fonts: {
          heading: "Inter, sans-serif",
          body: "Inter, sans-serif",
        },
        radius: "0.5rem",
        spacing: {
          section: "6rem",
        },
      },
      settings: {
        siteName: name,
        tagline: "Bienvenue sur votre site",
        availableModules: modules,
      },
    },
  });

  console.log(`✅ Tenant créé avec succès`);
  console.log(`   Tenant slug: ${tenant.slug}`);
  console.log(`   Tenant name: ${tenant.name}`);
  console.log(`   Tenant id: ${tenant.id}`);
  console.log(`   Modules disponibles: ${modules.length}`);
  console.log(`\n   Vous pouvez maintenant accéder à: http://localhost:3001/${tenant.slug}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
