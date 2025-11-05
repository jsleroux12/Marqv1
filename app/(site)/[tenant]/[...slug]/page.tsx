import { getCurrentTenant, getTenantBySlug } from "@/lib/tenant";
import { getPublishedPageBySlug } from "@/lib/pages";
import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/block-renderer";

export default async function TenantPage({
  params,
}: {
  params: Promise<{ tenant: string; slug: string[] }>;
}) {
  const { tenant: tenantSlug, slug: slugParts } = await params;
  
  // Le layout vérifie déjà le tenant, mais on le récupère ici pour l'utiliser
  let tenant = await getTenantBySlug(tenantSlug);
  if (!tenant) {
    tenant = await getCurrentTenant();
  }

  if (!tenant) {
    notFound();
  }

  const slug = slugParts.join("/");
  const page = await getPublishedPageBySlug(tenant.id, slug);

  if (!page) {
    notFound();
  }

  return (
    <main>
      {page.blocks.map((block) => (
        <BlockRenderer key={block.id} type={block.type} data={block.data} />
      ))}
    </main>
  );
}

