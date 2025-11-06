import { getTenantBySlug, getCurrentTenant, getUserTenants } from "@/lib/tenant";
import { ThemeProvider } from "@/components/theme-provider";
import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function TenantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ tenant: string }>;
}) {
  try {
    const { tenant: tenantSlug } = await params;
    
    // Récupérer le tenant par slug ou par le tenant actuel
    let tenant = await getTenantBySlug(tenantSlug);
    
    if (!tenant) {
      tenant = await getCurrentTenant();
    }

    // Si toujours pas de tenant, essayer de récupérer depuis l'utilisateur connecté
    if (!tenant) {
      const session = await getServerSession(authOptions);
      if (session?.user?.id) {
        const userTenants = await getUserTenants(session.user.id);
        if (userTenants.length > 0) {
          // Si l'utilisateur a un tenant et que le slug ne correspond pas, rediriger vers le bon slug
          const userTenant = userTenants[0];
          if (userTenant.slug !== tenantSlug) {
            redirect(`/${userTenant.slug}`);
          }
          tenant = userTenant;
        }
      }
    }

    if (!tenant) {
      notFound();
    }

    // Si le slug dans l'URL ne correspond pas au slug actuel du tenant, rediriger
    if (tenant.slug !== tenantSlug) {
      redirect(`/${tenant.slug}`);
    }

    return <ThemeProvider tenant={tenant}>{children}</ThemeProvider>;
  } catch (error) {
    console.error("Error loading tenant:", error);
    notFound();
  }
}

