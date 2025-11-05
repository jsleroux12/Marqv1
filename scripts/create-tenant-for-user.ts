import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Remplacer par votre username ou email
  const username = "jsleroux"; // Changez cela
  
  const user = await prisma.user.findUnique({
    where: { username },
  });

  if (!user) {
    console.error(`Utilisateur avec le username "${username}" non trouvé`);
    process.exit(1);
  }

  // Vérifier si l'utilisateur a déjà un tenant
  const existingTenants = await prisma.userTenant.findMany({
    where: { userId: user.id },
  });

  if (existingTenants.length > 0) {
    console.log(`L'utilisateur a déjà ${existingTenants.length} tenant(s) associé(s)`);
    process.exit(0);
  }

  // Vérifier si le slug existe déjà
  let tenantSlug = username.toLowerCase().replace(/[^a-z0-9-]/g, "-");
  let counter = 1;
  while (await prisma.tenant.findUnique({ where: { slug: tenantSlug } })) {
    tenantSlug = `${username.toLowerCase().replace(/[^a-z0-9-]/g, "-")}-${counter}`;
    counter++;
  }

  // Créer un tenant par défaut
  const tenant = await prisma.tenant.create({
    data: {
      slug: tenantSlug,
      name: user.name || username,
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
        siteName: user.name || username,
        tagline: "Bienvenue sur votre site",
      },
    },
  });

  // Associer l'utilisateur au tenant
  await prisma.userTenant.create({
    data: {
      userId: user.id,
      tenantId: tenant.id,
      role: "OWNER",
    },
  });

  console.log(`✅ Tenant créé et associé à l'utilisateur "${username}"`);
  console.log(`   Tenant slug: ${tenant.slug}`);
  console.log(`   Tenant name: ${tenant.name}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

