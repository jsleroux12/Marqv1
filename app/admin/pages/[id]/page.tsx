import { getCurrentTenant, getUserTenants } from "@/lib/tenant";
import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { PageEditor } from "@/components/admin/page-editor";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function EditPagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  // Utiliser la même logique que le layout pour récupérer le tenant
  let tenant = await getCurrentTenant();

  // Si pas de tenant dans les headers, chercher le tenant de l'utilisateur connecté
  if (!tenant) {
    const session = await getServerSession(authOptions);
    if (session?.user?.id) {
      const userTenants = await getUserTenants(session.user.id);
      if (userTenants.length > 0) {
        tenant = userTenants[0];
      }
    }
  }

  if (!tenant) {
    return <div>Aucun tenant trouvé</div>;
  }

  const page = await db.page.findFirst({
    where: { id, tenantId: tenant.id },
    include: {
      blocks: {
        orderBy: { order: "asc" },
      },
    },
  });

  if (!page) {
    notFound();
  }

  // Récupérer les modules disponibles depuis les settings du tenant
  const settings = tenant.settings as { availableModules?: string[] } | null;
  const availableModules = settings?.availableModules || [];

  return <PageEditor page={page} tenantSlug={tenant.slug} availableModules={availableModules} />;
}

