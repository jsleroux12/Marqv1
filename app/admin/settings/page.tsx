import { getCurrentTenant, getUserTenants } from "@/lib/tenant";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SettingsTabs } from "@/components/admin/settings-tabs";

export default async function SettingsPage() {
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

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Paramètres</h2>
        <p className="text-muted-foreground">Gérez les paramètres de votre site</p>
      </div>

      <SettingsTabs
        tenant={{
          id: tenant.id,
          name: tenant.name,
          slug: tenant.slug,
          domain: tenant.domain,
        }}
      />
    </div>
  );
}

