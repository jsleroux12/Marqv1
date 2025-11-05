"use client";

export function GenericView({ data }: { data: unknown }) {
  return (
    <div className="container-custom section-spacing">
      <div className="rounded-lg border border-dashed bg-muted/50 p-8 text-center">
        <p className="text-sm text-muted-foreground">
          Bloc générique - En attente d&apos;implémentation
        </p>
        <pre className="mt-4 text-xs text-muted-foreground">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    </div>
  );
}

