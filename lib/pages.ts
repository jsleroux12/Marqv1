import { db } from "@/lib/db";
import { Page, Block, PageStatus, Prisma } from "@prisma/client";

export type PageWithBlocks = Page & {
  blocks: Block[];
};

/**
 * Récupère une page par son slug pour un tenant donné
 */
export async function getPageBySlug(
  tenantId: string,
  slug: string
): Promise<PageWithBlocks | null> {
  return await db.page.findUnique({
    where: {
      tenantId_slug: {
        tenantId,
        slug,
      },
    },
    include: {
      blocks: {
        orderBy: {
          order: "asc",
        },
      },
    },
  });
}

/**
 * Récupère une page publiée par son slug
 */
export async function getPublishedPageBySlug(
  tenantId: string,
  slug: string
): Promise<PageWithBlocks | null> {
  return await db.page.findFirst({
    where: {
      tenantId,
      slug,
      status: PageStatus.PUBLISHED,
    },
    include: {
      blocks: {
        orderBy: {
          order: "asc",
        },
      },
    },
  });
}

/**
 * Liste toutes les pages d'un tenant
 */
export async function getTenantPages(tenantId: string) {
  return await db.page.findMany({
    where: { tenantId },
    orderBy: { updatedAt: "desc" },
  });
}

/**
 * Liste toutes les pages publiées d'un tenant
 */
export async function getPublishedPages(tenantId: string) {
  return await db.page.findMany({
    where: {
      tenantId,
      status: PageStatus.PUBLISHED,
    },
    orderBy: { publishedAt: "desc" },
  });
}

/**
 * Crée une nouvelle page
 */
export async function createPage(data: {
  tenantId: string;
  slug: string;
  title: string;
  description?: string;
  status?: PageStatus;
  seo?: Record<string, unknown>;
}) {
  return await db.page.create({
    data: {
      ...data,
      status: data.status ?? PageStatus.DRAFT,
      seo: data.seo as Prisma.InputJsonValue | undefined,
    },
  });
}

/**
 * Met à jour une page
 */
export async function updatePage(
  pageId: string,
  tenantId: string,
  data: Partial<{
    slug: string;
    title: string;
    description: string;
    status: PageStatus;
    seo: Record<string, unknown>;
  }>
) {
  // Vérifier que la page appartient au tenant
  const page = await db.page.findFirst({
    where: { id: pageId, tenantId },
  });

  if (!page) {
    throw new Error("Page not found or access denied");
  }

  return await db.page.update({
    where: { id: pageId },
    data: {
      ...data,
      publishedAt: data.status === PageStatus.PUBLISHED ? new Date() : undefined,
      seo: data.seo as Prisma.InputJsonValue | undefined,
    },
  });
}

/**
 * Supprime une page
 */
export async function deletePage(pageId: string, tenantId: string) {
  // Vérifier que la page appartient au tenant
  const page = await db.page.findFirst({
    where: { id: pageId, tenantId },
  });

  if (!page) {
    throw new Error("Page not found or access denied");
  }

  return await db.page.delete({
    where: { id: pageId },
  });
}

/**
 * Crée un nouveau bloc
 */
export async function createBlock(data: {
  pageId: string;
  tenantId: string;
  type: string;
  order: number;
  data: Record<string, unknown>;
}) {
  // Vérifier que la page appartient au tenant
  const page = await db.page.findFirst({
    where: { id: data.pageId, tenantId: data.tenantId },
  });

  if (!page) {
    throw new Error("Page not found or access denied");
  }

  return await db.block.create({
    data: {
      ...data,
      data: data.data as Prisma.InputJsonValue,
    },
  });
}

/**
 * Met à jour un bloc
 */
export async function updateBlock(
  blockId: string,
  tenantId: string,
  data: Partial<{
    type: string;
    order: number;
    data: Record<string, unknown>;
  }>
) {
  // Vérifier que le bloc appartient au tenant
  const block = await db.block.findFirst({
    where: { id: blockId, tenantId },
  });

  if (!block) {
    throw new Error("Block not found or access denied");
  }

  return await db.block.update({
    where: { id: blockId },
    data: {
      ...data,
      data: data.data as Prisma.InputJsonValue | undefined,
    },
  });
}

/**
 * Supprime un bloc
 */
export async function deleteBlock(blockId: string, tenantId: string) {
  // Vérifier que le bloc appartient au tenant
  const block = await db.block.findFirst({
    where: { id: blockId, tenantId },
  });

  if (!block) {
    throw new Error("Block not found or access denied");
  }

  return await db.block.delete({
    where: { id: blockId },
  });
}

/**
 * Réorganise les blocs d'une page
 */
export async function reorderBlocks(
  pageId: string,
  tenantId: string,
  blockIds: string[]
) {
  // Vérifier que la page appartient au tenant
  const page = await db.page.findFirst({
    where: { id: pageId, tenantId },
  });

  if (!page) {
    throw new Error("Page not found or access denied");
  }

  // Mettre à jour l'ordre de chaque bloc
  const updates = blockIds.map((blockId, index) =>
    db.block.updateMany({
      where: { id: blockId, pageId, tenantId },
      data: { order: index },
    })
  );

  await db.$transaction(updates);
}

