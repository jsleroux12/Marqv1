import { PrismaClient, PageStatus, Prisma } from "@prisma/client";
import { getBlockDefinition } from "@/modules/registry";

const prisma = new PrismaClient();

async function main() {
  // Récupérer le tenant par slug "jsleroux" ou le premier tenant disponible
  let tenant = await prisma.tenant.findFirst({
    where: {
      slug: "jsleroux",
    },
  });

  if (!tenant) {
    // Si pas de tenant avec slug "jsleroux", prendre le premier tenant
    tenant = await prisma.tenant.findFirst();
  }

  if (!tenant) {
    console.error("Aucun tenant trouvé");
    process.exit(1);
  }

  console.log(`Utilisation du tenant : ${tenant.name} (${tenant.slug})`);

  // Vérifier si la page existe déjà
  const existingPage = await prisma.page.findFirst({
    where: {
      tenantId: tenant.id,
      slug: "jsleroux",
    },
  });

  if (existingPage) {
    console.log("La page 'jsleroux' existe déjà");
    process.exit(0);
  }

  // Construire l'URL publique par défaut
  const defaultPublicUrl = `/${tenant.slug}/jsleroux`;

  // Créer la page
  const page = await prisma.page.create({
    data: {
      tenantId: tenant.id,
      title: "jsleroux",
      slug: "jsleroux",
      description: "",
      status: PageStatus.DRAFT,
      seo: {
        publicUrl: defaultPublicUrl,
      } as Prisma.InputJsonValue,
    },
  });

  console.log(`Page créée avec succès : ${page.id}`);

  // Créer les blocs par défaut : Header, Hero, Footer
  const defaultBlocks = [
    {
      type: "header",
      zone: "header-1",
      order: 0,
    },
    {
      type: "hero",
      zone: "main",
      order: 0,
    },
    {
      type: "footer",
      zone: "footer",
      order: 0,
    },
  ];

  // Créer les blocs avec leurs données par défaut et leurs positions de layout
  for (const blockConfig of defaultBlocks) {
    const blockDef = getBlockDefinition(blockConfig.type);
    if (blockDef) {
      await prisma.block.create({
        data: {
          pageId: page.id,
          tenantId: tenant.id,
          type: blockConfig.type,
          order: blockConfig.order,
          data: {
            ...(blockDef.defaultData as Record<string, unknown>),
            layout: {
              zone: blockConfig.zone,
              order: blockConfig.order,
            },
          } as Prisma.InputJsonValue,
        },
      });
    }
  }

  console.log("Blocs par défaut créés avec succès");
  console.log(`Page disponible à l'URL : ${defaultPublicUrl}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

