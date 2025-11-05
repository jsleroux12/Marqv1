import { db } from "@/lib/db";
import { Tenant } from "@prisma/client";
import { cache } from "react";
import { headers } from "next/headers";

/**
 * Récupère le tenant actuel depuis les headers du middleware
 */
export const getCurrentTenant = cache(async (): Promise<Tenant | null> => {
  try {
    const headersList = await headers();
    const hostname = headersList.get("x-hostname");
    const subdomain = headersList.get("x-subdomain");
    const urlSlug = headersList.get("x-url-slug");

    // Chercher par domaine exact
    if (hostname) {
      const tenant = await db.tenant.findUnique({
        where: { domain: hostname },
      });
      if (tenant) {
        return tenant;
      }
    }

    // Chercher par sous-domaine
    if (subdomain) {
      const tenant = await db.tenant.findUnique({
        where: { slug: subdomain },
      });
      if (tenant) {
        return tenant;
      }
    }

    // Chercher par slug dans l'URL
    if (urlSlug) {
      const tenant = await db.tenant.findUnique({
        where: { slug: urlSlug },
      });
      if (tenant) {
        return tenant;
      }
    }

    return null;
  } catch (error) {
    console.error("Error getting current tenant:", error);
    return null;
  }
});

/**
 * Récupère un tenant par son slug
 */
export async function getTenantBySlug(slug: string): Promise<Tenant | null> {
  try {
    return await db.tenant.findUnique({
      where: { slug },
    });
  } catch (error) {
    console.error("Error getting tenant by slug:", error);
    return null;
  }
}

/**
 * Récupère un tenant par son domaine
 */
export async function getTenantByDomain(domain: string): Promise<Tenant | null> {
  return await db.tenant.findUnique({
    where: { domain },
  });
}

/**
 * Vérifie si un utilisateur a accès à un tenant
 */
export async function userHasAccessToTenant(
  userId: string,
  tenantId: string
): Promise<boolean> {
  const access = await db.userTenant.findUnique({
    where: {
      userId_tenantId: {
        userId,
        tenantId,
      },
    },
  });

  return !!access;
}

/**
 * Récupère le rôle d'un utilisateur pour un tenant
 */
export async function getUserRoleForTenant(
  userId: string,
  tenantId: string
): Promise<string | null> {
  const userTenant = await db.userTenant.findUnique({
    where: {
      userId_tenantId: {
        userId,
        tenantId,
      },
    },
  });

  return userTenant?.role ?? null;
}

/**
 * Liste tous les tenants d'un utilisateur
 */
export async function getUserTenants(userId: string) {
  const userTenants = await db.userTenant.findMany({
    where: { userId },
    include: {
      tenant: true,
    },
  });

  return userTenants.map((ut) => ({
    ...ut.tenant,
    role: ut.role,
  }));
}

/**
 * Récupère le tenant pour l'admin (depuis headers ou utilisateur connecté)
 * Cette fonction garantit un rendu cohérent entre serveur et client
 */
export async function getAdminTenant(): Promise<Tenant | null> {
  // D'abord essayer de récupérer le tenant depuis les headers (pour les routes tenant)
  let tenant = await getCurrentTenant();

  // Si pas de tenant dans les headers, chercher le tenant de l'utilisateur connecté
  if (!tenant) {
    // Note: Cette fonction nécessite d'importer getServerSession depuis next-auth
    // Pour éviter les dépendances circulaires, on laisse le code dans les pages
    // ou on peut créer un helper séparé
  }

  return tenant;
}

/**
 * Détecte le tenant à partir du host
 */
export async function detectTenantFromHost(host: string): Promise<Tenant | null> {
  // Nettoyer le host (retirer le port si présent)
  const cleanHost = host.split(":")[0];

  // D'abord, chercher par domaine exact
  const tenant = await getTenantByDomain(cleanHost);
  if (tenant) {
    return tenant;
  }

  // Ensuite, chercher par sous-domaine (ex: acme.myapp.com -> acme)
  const subdomain = cleanHost.split(".")[0];
  if (subdomain && subdomain !== "www" && subdomain !== "localhost") {
    return await getTenantBySlug(subdomain);
  }

  return null;
}

