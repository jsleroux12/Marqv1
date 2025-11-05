import { getTenantBySlug, getCurrentTenant } from "@/lib/tenant";
import { ThemeProvider } from "@/components/theme-provider";
import { notFound } from "next/navigation";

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

    if (!tenant) {
      notFound();
    }

    return <ThemeProvider tenant={tenant}>{children}</ThemeProvider>;
  } catch (error) {
    console.error("Error loading tenant:", error);
    notFound();
  }
}

