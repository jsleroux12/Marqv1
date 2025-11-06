import { Block } from "@prisma/client";
import { BlockRenderer } from "@/components/block-renderer";

interface PageLayoutProps {
  blocks: Block[];
}

type LayoutZone = 
  | "header-1" | "header-2" | "header-3" | "header-4" | "header-5" | "header-6"
  | "left" | "main" | "right" | "footer";

interface ZoneBlocks {
  "header-1": Block[];
  "header-2": Block[];
  "header-3": Block[];
  "header-4": Block[];
  "header-5": Block[];
  "header-6": Block[];
  left: Block[];
  main: Block[];
  right: Block[];
  footer: Block[];
}

export function PageLayout({ blocks }: PageLayoutProps) {
  // Organiser les blocs par zone
  const organized: ZoneBlocks = {
    "header-1": [],
    "header-2": [],
    "header-3": [],
    "header-4": [],
    "header-5": [],
    "header-6": [],
    left: [],
    main: [],
    right: [],
    footer: [],
  };

  blocks.forEach((block) => {
    const data = block.data as Record<string, unknown>;
    const layout = data.layout as { zone?: string; order?: number } | undefined;
    let zone = (layout?.zone || "main") as LayoutZone;
    
    // Rétrocompatibilité : "header" devient "header-1"
    if (zone === "header") {
      zone = "header-1";
    }

    if (organized[zone]) {
      organized[zone].push(block);
    }
  });

  // Trier par order dans chaque zone
  Object.keys(organized).forEach((zone) => {
    organized[zone as LayoutZone].sort((a, b) => {
      const aData = a.data as Record<string, unknown>;
      const bData = b.data as Record<string, unknown>;
      const aLayout = aData.layout as { order?: number } | undefined;
      const bLayout = bData.layout as { order?: number } | undefined;
      return (aLayout?.order || a.order) - (bLayout?.order || b.order);
    });
  });

  // Si aucun bloc n'a de layout personnalisé, utiliser l'ordre par défaut
  const hasLayout = blocks.some((block) => {
    const data = block.data as Record<string, unknown>;
    return data.layout;
  });

  if (!hasLayout) {
    // Rendre les blocs dans l'ordre par défaut (comme avant)
    return (
      <main>
        {blocks.map((block) => (
          <BlockRenderer key={block.id} type={block.type} data={block.data} />
        ))}
      </main>
    );
  }

  return (
    <main>
      {/* Header avec 6 colonnes */}
      {(organized["header-1"].length > 0 ||
        organized["header-2"].length > 0 ||
        organized["header-3"].length > 0 ||
        organized["header-4"].length > 0 ||
        organized["header-5"].length > 0 ||
        organized["header-6"].length > 0) && (
        <header className="container-custom">
          <div className="grid grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((num) => {
              const headerZone = `header-${num}` as LayoutZone;
              const headerBlocks = organized[headerZone];
              return (
                <div key={num} className="col-span-1">
                  {headerBlocks.map((block) => (
                    <BlockRenderer
                      key={block.id}
                      type={block.type}
                      data={block.data}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </header>
      )}

      {/* Main content area */}
      {(organized.left.length > 0 ||
        organized.main.length > 0 ||
        organized.right.length > 0) && (
        <div className="grid grid-cols-12 gap-4">
          {/* Left Sidebar */}
          {organized.left.length > 0 && (
            <aside className="col-span-12 md:col-span-3">
              {organized.left.map((block) => (
                <BlockRenderer
                  key={block.id}
                  type={block.type}
                  data={block.data}
                />
              ))}
            </aside>
          )}

          {/* Main Content */}
          <div
            className={
              organized.left.length > 0 && organized.right.length > 0
                ? "col-span-12 md:col-span-6"
                : organized.left.length > 0 || organized.right.length > 0
                ? "col-span-12 md:col-span-9"
                : "col-span-12"
            }
          >
            {organized.main.map((block) => (
              <BlockRenderer
                key={block.id}
                type={block.type}
                data={block.data}
              />
            ))}
          </div>

          {/* Right Sidebar */}
          {organized.right.length > 0 && (
            <aside className="col-span-12 md:col-span-3">
              {organized.right.map((block) => (
                <BlockRenderer
                  key={block.id}
                  type={block.type}
                  data={block.data}
                />
              ))}
            </aside>
          )}
        </div>
      )}

      {/* Si aucun bloc dans left/main/right, afficher main quand même */}
      {organized.left.length === 0 &&
        organized.main.length === 0 &&
        organized.right.length === 0 &&
        blocks
          .filter((block) => {
            const data = block.data as Record<string, unknown>;
            const layout = data.layout as { zone?: string } | undefined;
            return layout?.zone === "main" || !layout;
          })
          .map((block) => (
            <BlockRenderer
              key={block.id}
              type={block.type}
              data={block.data}
            />
          ))}

      {/* Footer */}
      {organized.footer.length > 0 && (
        <footer>
          {organized.footer.map((block) => (
            <BlockRenderer
              key={block.id}
              type={block.type}
              data={block.data}
            />
          ))}
        </footer>
      )}
    </main>
  );
}

