import { NextRequest, NextResponse } from "next/server";
import { getCurrentTenant, getUserTenants } from "@/lib/tenant";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // Récupérer le tenant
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

  if (!tenant) {
    return NextResponse.json({ error: "No tenant found" }, { status: 401 });
  }

  // Vérifier que la page appartient au tenant
  const page = await db.page.findFirst({
    where: { id, tenantId: tenant.id },
    include: {
      blocks: {
        orderBy: { order: "asc" },
      },
    },
  });

  if (!page) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }

  return NextResponse.json({ blocks: page.blocks });
}

