import { BlockRenderer } from "@/components/block-renderer";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// Données de démo en dur (sans DB)
const demoBlocks = [
  {
    id: "1",
    type: "hero",
    data: {
      heading: "Bienvenue sur White Label Builder",
      subheading: "Créez des sites web modulaires et personnalisables en quelques minutes",
      cta: {
        text: "Commencer",
        href: "/signup",
      },
      secondaryCta: {
        text: "En savoir plus",
        href: "#about",
      },
      alignment: "center",
    },
  },
  {
    id: "2",
    type: "features",
    data: {
      heading: "Pourquoi choisir notre solution ?",
      features: [
        {
          icon: "rocket",
          title: "Rapide et performant",
          description: "Next.js 14 avec App Router pour des performances optimales",
        },
        {
          icon: "shield",
          title: "Sécurisé par défaut",
          description: "Authentification NextAuth et isolation des données par tenant",
        },
        {
          icon: "users",
          title: "Multi-tenant",
          description: "Un seul code, plusieurs sites clients avec thèmes personnalisés",
        },
        {
          icon: "zap",
          title: "10 blocs modulaires",
          description: "Hero, Gallery, Features, CTA, Pricing, FAQ et plus encore",
        },
        {
          icon: "star",
          title: "TypeScript strict",
          description: "100% typé avec Zod pour la validation des schémas",
        },
        {
          icon: "heart",
          title: "Open Source",
          description: "Code MIT, libre d'utilisation et d'adaptation",
        },
      ],
    },
  },
  {
    id: "3",
    type: "gallery",
    data: {
      heading: "Galerie d'exemples",
      images: [
        {
          url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
          alt: "Analytics Dashboard",
        },
        {
          url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
          alt: "Business Charts",
        },
        {
          url: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800",
          alt: "Team Meeting",
        },
      ],
      columns: "3",
    },
  },
  {
    id: "4",
    type: "pricing",
    data: {
      heading: "Tarifs simples et transparents",
      plans: [
        {
          name: "Starter",
          price: "Gratuit",
          period: "",
          features: [
            "1 tenant",
            "Pages illimitées",
            "10 blocs disponibles",
            "Support communautaire",
          ],
          cta: {
            text: "Commencer gratuitement",
            href: "/signup",
          },
          highlighted: false,
        },
        {
          name: "Pro",
          price: "29€",
          period: "mois",
          features: [
            "5 tenants",
            "Pages illimitées",
            "Tous les blocs",
            "Domaines personnalisés",
            "Support prioritaire",
          ],
          cta: {
            text: "Essayer Pro",
            href: "/signup",
          },
          highlighted: true,
        },
        {
          name: "Enterprise",
          price: "Sur devis",
          period: "",
          features: [
            "Tenants illimités",
            "Blocs personnalisés",
            "SLA garanti",
            "Support dédié",
            "Installation on-premise",
          ],
          cta: {
            text: "Nous contacter",
            href: "/contact",
          },
          highlighted: false,
        },
      ],
    },
  },
  {
    id: "5",
    type: "faq",
    data: {
      heading: "Questions fréquentes",
      questions: [
        {
          question: "Qu'est-ce qu'un site marque blanche ?",
          answer:
            "Un site marque blanche est une solution qui permet de créer plusieurs sites avec le même code, mais avec des designs et contenus différents pour chaque client.",
        },
        {
          question: "Puis-je personnaliser les blocs ?",
          answer:
            "Oui ! Chaque bloc est modulaire et vous pouvez créer vos propres blocs en suivant la structure : schema.ts, view.tsx et editor.tsx.",
        },
        {
          question: "Comment fonctionne le multi-tenant ?",
          answer:
            "Chaque tenant (client) a son propre slug, domaine optionnel et thème. Les données sont isolées par tenant dans la base de données.",
        },
        {
          question: "Quelles sont les technologies utilisées ?",
          answer:
            "Next.js 14, TypeScript, Prisma, PostgreSQL, NextAuth, Tailwind CSS, shadcn/ui et Zod.",
        },
      ],
    },
  },
  {
    id: "6",
    type: "cta",
    data: {
      heading: "Prêt à créer votre premier site ?",
      description: "Configurez la base de données et lancez le seed pour voir les vrais tenants",
      primaryButton: {
        text: "Voir la documentation",
        href: "/README.md",
      },
      secondaryButton: {
        text: "Guide de démarrage",
        href: "/QUICKSTART.md",
      },
    },
  },
];

export default function PreviewPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header avec Login et Signup */}
      <header className="border-b bg-background sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/preview" className="text-xl font-bold">
                White Label Builder
              </Link>
              <p className="text-sm text-muted-foreground hidden sm:inline">
                🎨 Mode Preview
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" asChild>
                <Link href="/auth/signin">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Signup</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="border-b bg-muted/50 px-4 py-3">
        <div className="container mx-auto">
          <p className="text-sm text-muted-foreground">
            🎨 <strong>Mode Preview</strong> - Aperçu des blocs sans base de données
          </p>
        </div>
      </div>

      {demoBlocks.map((block) => (
        <BlockRenderer key={block.id} type={block.type} data={block.data} />
      ))}

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        <div className="container mx-auto">
          <p>
            White Label Builder - Créé avec ❤️ par votre équipe
          </p>
          <p className="mt-2">
            Pour activer la base de données : <code className="rounded bg-muted px-2 py-1">pnpm db:push && pnpm db:seed</code>
          </p>
        </div>
      </footer>
    </main>
  );
}

