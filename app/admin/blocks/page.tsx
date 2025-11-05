import { blockRegistry } from "@/modules/registry";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BlockActions } from "@/components/admin/block-actions";

function hasDefaultData(data: unknown): data is Record<string, unknown> {
  return data !== undefined && data !== null && typeof data === "object";
}

export default function BlocksPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Modules bloc</h2>
          <p className="text-muted-foreground">
            Gérez tous les modules de blocs disponibles pour créer vos pages
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {blockRegistry.map((block) => {
          const hasData = hasDefaultData(block.defaultData);
          const defaultDataStr = hasData 
            ? JSON.stringify(block.defaultData, null, 2)
            : "";
          
          return (
            <Card key={block.type} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2 flex-wrap">
                      {block.label}
                      <Badge variant="secondary" className="text-xs font-mono">
                        {block.type}
                      </Badge>
                    </CardTitle>
                    <CardDescription className="mt-2">{block.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 pt-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium text-muted-foreground">Icône:</span>
                    <Badge variant="outline" className="text-xs">
                      {block.icon}
                    </Badge>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium text-muted-foreground">Type:</span>{" "}
                    <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
                      {block.type}
                    </code>
                  </div>
                  {hasData && (
                    <div className="text-sm">
                      <span className="font-medium text-muted-foreground">Données par défaut:</span>
                      <div className="mt-1 rounded bg-muted/50 p-2 text-xs">
                        <pre className="overflow-x-auto">
                          {defaultDataStr.slice(0, 100)}
                          {defaultDataStr.length > 100 ? "..." : ""}
                        </pre>
                      </div>
                    </div>
                  )}
                  <div className="pt-2 border-t">
                    <BlockActions blockType={block.type} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {blockRegistry.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground">Aucun module de bloc disponible</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Comment utiliser les modules</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>
            • Les modules de blocs sont disponibles lors de l&apos;édition d&apos;une page
          </p>
          <p>
            • Cliquez sur &quot;Ajouter un bloc&quot; dans l&apos;éditeur de page pour choisir un module
          </p>
          <p>
            • Chaque module peut être personnalisé avec son propre éditeur
          </p>
          <p>
            • Les modules peuvent être réorganisés en utilisant les flèches haut/bas
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

