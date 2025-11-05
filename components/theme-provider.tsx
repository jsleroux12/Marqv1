"use client";

import { Tenant } from "@prisma/client";
import { themeToStyle } from "@/lib/theme";

export function ThemeProvider({
  tenant,
  children,
}: {
  tenant: Tenant | null;
  children: React.ReactNode;
}) {
  const style = themeToStyle(tenant);

  return (
    <div style={style} className="min-h-screen">
      {children}
    </div>
  );
}

