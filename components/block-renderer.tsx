import { getBlockView } from "@/modules/registry";

export function BlockRenderer({ type, data }: { type: string; data: unknown }) {
  const ViewComponent = getBlockView(type);

  if (!ViewComponent) {
    return (
      <div className="container-custom section-spacing">
        <div className="rounded-lg border border-destructive bg-destructive/10 p-4 text-center">
          <p className="text-destructive">
            Bloc inconnu : <code className="font-mono">{type}</code>
          </p>
        </div>
      </div>
    );
  }

  return <ViewComponent data={data} />;
}

