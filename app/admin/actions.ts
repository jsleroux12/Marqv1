"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { getCurrentTenant, getUserTenants } from "@/lib/tenant";
import { PageStatus, Prisma } from "@prisma/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getBlockDefinition } from "@/modules/registry";

/**
 * Récupère le tenant pour les actions admin
 * Utilise la même logique que le layout admin
 */
async function getAdminTenant() {
  let tenant = await getCurrentTenant();

  if (!tenant) {
    const session = await getServerSession(authOptions);
    if (session?.user?.id) {
      const userTenants = await getUserTenants(session.user.id);
      if (userTenants.length > 0) {
        tenant = userTenants[0];
      }
    }
  }

  return tenant;
}

export async function createPageAction(data: {
  title: string;
  slug: string;
  description?: string;
}) {
  const tenant = await getAdminTenant();
  if (!tenant) {
    throw new Error("No tenant found");
  }

  // Construire l'URL publique par défaut
  const defaultPublicUrl = data.slug === "home" 
    ? `/${tenant.slug}` 
    : `/${tenant.slug}/${data.slug}`;

  const page = await db.page.create({
    data: {
      tenantId: tenant.id,
      title: data.title,
      slug: data.slug,
      description: data.description,
      status: PageStatus.DRAFT,
      seo: {
        publicUrl: defaultPublicUrl,
      } as Prisma.InputJsonValue,
    },
  });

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
      await db.block.create({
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

  revalidatePath("/admin/pages");
  return page;
}

export async function updatePageAction(
  pageId: string,
  data: {
    title?: string;
    slug?: string;
    description?: string;
    status?: PageStatus;
    seo?: Record<string, unknown>;
  }
) {
  const tenant = await getAdminTenant();
  if (!tenant) {
    throw new Error("No tenant found");
  }

  const page = await db.page.findFirst({
    where: { id: pageId, tenantId: tenant.id },
  });

  if (!page) {
    throw new Error("Page not found");
  }

  const updated = await db.page.update({
    where: { id: pageId },
    data: {
      ...data,
      publishedAt: data.status === PageStatus.PUBLISHED ? new Date() : page.publishedAt,
      seo: data.seo as Prisma.InputJsonValue | undefined,
    },
  });

  revalidatePath("/admin/pages");
  revalidatePath(`/[tenant]`, "page");
  return updated;
}

export async function deletePageAction(pageId: string) {
  const tenant = await getAdminTenant();
  if (!tenant) {
    throw new Error("No tenant found");
  }

  const page = await db.page.findFirst({
    where: { id: pageId, tenantId: tenant.id },
  });

  if (!page) {
    throw new Error("Page not found");
  }

  await db.page.delete({ where: { id: pageId } });

  revalidatePath("/admin/pages");
  revalidatePath(`/[tenant]`, "page");
}

export async function createBlockAction(data: {
  pageId: string;
  type: string;
  data: Record<string, unknown>;
  order: number;
}) {
  const tenant = await getAdminTenant();
  if (!tenant) {
    throw new Error("No tenant found");
  }

  const page = await db.page.findFirst({
    where: { id: data.pageId, tenantId: tenant.id },
  });

  if (!page) {
    throw new Error("Page not found");
  }

  const block = await db.block.create({
    data: {
      pageId: data.pageId,
      tenantId: tenant.id,
      type: data.type,
      order: data.order,
      data: data.data as Prisma.InputJsonValue,
    },
  });

  revalidatePath(`/admin/pages/${data.pageId}`);
  revalidatePath(`/[tenant]`, "page");
  return block;
}

export async function updateBlockAction(
  blockId: string,
  data: {
    type?: string;
    data?: Record<string, unknown>;
    order?: number;
  }
) {
  const tenant = await getAdminTenant();
  if (!tenant) {
    throw new Error("No tenant found");
  }

  const block = await db.block.findFirst({
    where: { id: blockId, tenantId: tenant.id },
  });

  if (!block) {
    throw new Error("Block not found");
  }

  const updated = await db.block.update({
    where: { id: blockId },
    data: {
      ...data,
      data: data.data as Prisma.InputJsonValue | undefined,
    },
  });

  revalidatePath(`/admin/pages/${block.pageId}`);
  revalidatePath(`/[tenant]`, "page");
  return updated;
}

export async function deleteBlockAction(blockId: string) {
  const tenant = await getAdminTenant();
  if (!tenant) {
    throw new Error("No tenant found");
  }

  const block = await db.block.findFirst({
    where: { id: blockId, tenantId: tenant.id },
  });

  if (!block) {
    throw new Error("Block not found");
  }

  await db.block.delete({ where: { id: blockId } });

  revalidatePath(`/admin/pages/${block.pageId}`);
  revalidatePath(`/[tenant]`, "page");
}

export async function reorderBlocksAction(pageId: string, blockIds: string[]) {
  const tenant = await getAdminTenant();
  if (!tenant) {
    throw new Error("No tenant found");
  }

  const page = await db.page.findFirst({
    where: { id: pageId, tenantId: tenant.id },
  });

  if (!page) {
    throw new Error("Page not found");
  }

  // Mettre à jour l'ordre de chaque bloc
  const updates = blockIds.map((blockId, index) =>
    db.block.updateMany({
      where: { id: blockId, pageId, tenantId: tenant.id },
      data: { order: index },
    })
  );

  await db.$transaction(updates);

  revalidatePath(`/admin/pages/${pageId}`);
  revalidatePath(`/[tenant]`, "page");
}

export async function updateTenantAction(data: {
  name?: string;
  slug?: string;
  domain?: string | null;
}) {
  const tenant = await getAdminTenant();
  if (!tenant) {
    throw new Error("No tenant found");
  }

  // Vérifier si le slug est unique s'il est modifié
  if (data.slug && data.slug !== tenant.slug) {
    const existingTenant = await db.tenant.findUnique({
      where: { slug: data.slug },
    });
    if (existingTenant) {
      throw new Error("Ce slug est déjà utilisé par un autre tenant");
    }
  }

  // Vérifier si le domaine est unique s'il est modifié
  if (data.domain !== undefined && data.domain !== tenant.domain) {
    if (data.domain) {
      const existingTenant = await db.tenant.findUnique({
        where: { domain: data.domain },
      });
      if (existingTenant) {
        throw new Error("Ce domaine est déjà utilisé par un autre tenant");
      }
    }
  }

  const updated = await db.tenant.update({
    where: { id: tenant.id },
    data: {
      name: data.name,
      slug: data.slug,
      domain: data.domain,
    },
  });

  revalidatePath("/admin/settings");
  revalidatePath(`/[tenant]`, "page");
  return updated;
}

