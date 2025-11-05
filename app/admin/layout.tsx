import { getCurrentTenant, getUserTenants } from "@/lib/tenant";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Home, FileText, Settings, Menu, Blocks } from "lucide-react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // D'abord essayer de récupérer le tenant depuis les headers (pour les routes tenant)
  let tenant = await getCurrentTenant();

  // Si pas de tenant dans les headers, chercher le tenant de l'utilisateur connecté
  if (!tenant) {
    const session = await getServerSession(authOptions);
    if (session?.user?.id) {
      const userTenants = await getUserTenants(session.user.id);
      if (userTenants.length > 0) {
        tenant = userTenants[0];
      } else {
        // Si l'utilisateur n'a pas de tenant, créer un tenant par défaut
        const user = await db.user.findUnique({
          where: { id: session.user.id },
        });

        if (user) {
          const username = user.username || user.email.split("@")[0];
          let tenantSlug = username.toLowerCase().replace(/[^a-z0-9-]/g, "-");
          
          // Vérifier si le slug existe déjà
          let counter = 1;
          while (await db.tenant.findUnique({ where: { slug: tenantSlug } })) {
            tenantSlug = `${username.toLowerCase().replace(/[^a-z0-9-]/g, "-")}-${counter}`;
            counter++;
          }

          tenant = await db.tenant.create({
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

          // Associer l'utilisateur au tenant avec le rôle OWNER
          await db.userTenant.create({
            data: {
              userId: user.id,
              tenantId: tenant.id,
              role: "OWNER",
            },
          });
        }
      }
    }
  }

  if (!tenant) {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden w-64 border-r bg-muted/40 md:block">
        <div className="sticky top-0 flex h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/admin" className="flex items-center gap-2 font-semibold">
              <Menu className="h-6 w-6" />
              <span>{tenant.name}</span>
            </Link>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <Link
                href="/admin"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Home className="h-4 w-4" />
                Dashboard
              </Link>
              <Link
                href="/admin/pages"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <FileText className="h-4 w-4" />
                Pages
              </Link>
              <Link
                href="/admin/blocks"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Blocks className="h-4 w-4" />
                Modules bloc
              </Link>
              <Link
                href="/admin/settings"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Settings className="h-4 w-4" />
                Paramètres
              </Link>
            </nav>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <div className="w-full flex-1">
            <h1 className="text-lg font-semibold">Admin - {tenant.name}</h1>
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}

