import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Début du seed...");

  // Créer les tenants de démo
  const acme = await prisma.tenant.upsert({
    where: { slug: "acme" },
    update: {},
    create: {
      slug: "acme",
      name: "ACME Corp",
      domain: "acme.localhost",
      logo: null,
      favicon: null,
      theme: {
        colors: {
          primary: "220 90% 56%", // Blue
          secondary: "280 70% 60%", // Purple
          neutral: "220 13% 46%",
          accent: "38 92% 50%", // Orange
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
        siteName: "ACME Corp",
        tagline: "Innovation at its finest",
        contact: {
          email: "hello@acme.com",
          phone: "+1 234 567 8900",
        },
      },
    },
  });

  const lesbois = await prisma.tenant.upsert({
    where: { slug: "lesbois" },
    update: {},
    create: {
      slug: "lesbois",
      name: "Les Bois",
      domain: "lesbois.localhost",
      logo: null,
      favicon: null,
      theme: {
        colors: {
          primary: "142 71% 45%", // Green
          secondary: "24 82% 58%", // Brown
          neutral: "30 8% 46%",
          accent: "48 96% 53%", // Yellow
        },
        fonts: {
          heading: "Georgia, serif",
          body: "system-ui, sans-serif",
        },
        radius: "0.25rem",
        spacing: {
          section: "5rem",
        },
      },
      settings: {
        siteName: "Les Bois",
        tagline: "Artisanat du bois naturel",
        contact: {
          email: "contact@lesbois.fr",
          phone: "+33 1 23 45 67 89",
        },
      },
    },
  });

  console.log("✅ Tenants créés : ACME & Les Bois");

  // Créer un utilisateur de test
  const user = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      name: "Admin User",
      emailVerified: new Date(),
    },
  });

  // Lier l'utilisateur aux tenants
  await prisma.userTenant.upsert({
    where: {
      userId_tenantId: {
        userId: user.id,
        tenantId: acme.id,
      },
    },
    update: {},
    create: {
      userId: user.id,
      tenantId: acme.id,
      role: Role.OWNER,
    },
  });

  await prisma.userTenant.upsert({
    where: {
      userId_tenantId: {
        userId: user.id,
        tenantId: lesbois.id,
      },
    },
    update: {},
    create: {
      userId: user.id,
      tenantId: lesbois.id,
      role: Role.OWNER,
    },
  });

  console.log("✅ Utilisateur admin créé et lié aux tenants");

  // Créer des pages de démo pour ACME
  const acmeHomePage = await prisma.page.upsert({
    where: {
      tenantId_slug: {
        tenantId: acme.id,
        slug: "home",
      },
    },
    update: {},
    create: {
      tenantId: acme.id,
      slug: "home",
      title: "Welcome to ACME Corp",
      description: "Innovation and excellence",
      status: "PUBLISHED",
      publishedAt: new Date(),
      seo: {
        title: "ACME Corp - Innovation at its finest",
        description: "Leading the way in technology and innovation",
        ogImage: null,
      },
    },
  });

  // Blocs pour la page d'accueil ACME
  await prisma.block.createMany({
    data: [
      {
        pageId: acmeHomePage.id,
        tenantId: acme.id,
        type: "hero",
        order: 0,
        data: {
          heading: "Innovation at its finest",
          subheading: "We build the future, today",
          cta: {
            text: "Get Started",
            href: "/contact",
          },
          image: null,
          alignment: "center",
        },
      },
      {
        pageId: acmeHomePage.id,
        tenantId: acme.id,
        type: "features",
        order: 1,
        data: {
          heading: "Why Choose ACME?",
          features: [
            {
              icon: "rocket",
              title: "Fast & Reliable",
              description: "Lightning-fast performance you can count on",
            },
            {
              icon: "shield",
              title: "Secure by Default",
              description: "Enterprise-grade security built-in",
            },
            {
              icon: "users",
              title: "Team Collaboration",
              description: "Work together seamlessly",
            },
          ],
        },
      },
      {
        pageId: acmeHomePage.id,
        tenantId: acme.id,
        type: "cta",
        order: 2,
        data: {
          heading: "Ready to get started?",
          description: "Join thousands of happy customers",
          primaryButton: {
            text: "Start Free Trial",
            href: "/signup",
          },
          secondaryButton: {
            text: "View Pricing",
            href: "/pricing",
          },
        },
      },
    ],
  });

  // Créer des pages de démo pour Les Bois
  const lesboisHomePage = await prisma.page.upsert({
    where: {
      tenantId_slug: {
        tenantId: lesbois.id,
        slug: "home",
      },
    },
    update: {},
    create: {
      tenantId: lesbois.id,
      slug: "home",
      title: "Bienvenue aux Bois",
      description: "Artisanat du bois naturel",
      status: "PUBLISHED",
      publishedAt: new Date(),
      seo: {
        title: "Les Bois - Artisanat du bois naturel",
        description: "Meubles et objets en bois massif faits main",
        ogImage: null,
      },
    },
  });

  // Blocs pour la page d'accueil Les Bois
  await prisma.block.createMany({
    data: [
      {
        pageId: lesboisHomePage.id,
        tenantId: lesbois.id,
        type: "hero",
        order: 0,
        data: {
          heading: "Artisanat du bois naturel",
          subheading: "Créations uniques en bois massif",
          cta: {
            text: "Découvrir",
            href: "/produits",
          },
          image: null,
          alignment: "left",
        },
      },
      {
        pageId: lesboisHomePage.id,
        tenantId: lesbois.id,
        type: "rich-text",
        order: 1,
        data: {
          content:
            "<h2>Notre savoir-faire</h2><p>Depuis plus de 20 ans, nous façonnons le bois avec passion et respect de la matière. Chaque pièce est unique et conçue pour durer.</p>",
        },
      },
      {
        pageId: lesboisHomePage.id,
        tenantId: lesbois.id,
        type: "gallery",
        order: 2,
        data: {
          heading: "Nos réalisations",
          images: [
            {
              url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800",
              alt: "Table en chêne massif",
            },
            {
              url: "https://images.unsplash.com/photo-1538688423619-a81d3f23454b?w=800",
              alt: "Étagère murale",
            },
            {
              url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800",
              alt: "Chaise en noyer",
            },
          ],
          columns: 3,
        },
      },
    ],
  });

  console.log("✅ Pages et blocs créés pour ACME et Les Bois");

  console.log("\n🎉 Seed terminé avec succès!\n");
  console.log("📝 Tenants créés:");
  console.log("  - ACME Corp (slug: acme)");
  console.log("  - Les Bois (slug: lesbois)");
  console.log("\n👤 Utilisateur de test:");
  console.log("  - Email: admin@example.com");
  console.log("  - Role: OWNER (pour les deux tenants)\n");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

