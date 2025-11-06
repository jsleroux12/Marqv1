import { HeaderData } from "./schema";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeaderView({ data }: { data: unknown }) {
  const header = data as HeaderData;

  return (
    <header
      className={cn(
        "w-full border-b bg-background",
        header.sticky && "sticky top-0 z-50",
        header.transparent && "bg-transparent border-transparent"
      )}
    >
      <div className="container-custom">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            {header.logo ? (
              <Link href="/" className="flex items-center">
                <Image src={header.logo} alt={header.logoText || "Logo"} width={40} height={40} className="h-10 w-auto" />
              </Link>
            ) : header.logoText ? (
              <Link href="/" className="text-xl font-bold">
                {header.logoText}
              </Link>
            ) : (
              <Link href="/" className="text-xl font-bold">
                Logo
              </Link>
            )}
          </div>

          {header.navigation && header.navigation.length > 0 && (
            <nav className="hidden md:flex items-center gap-6">
              {header.navigation.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}

          {header.cta && (
            <Button asChild size="sm">
              <Link href={header.cta.href}>{header.cta.text}</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

