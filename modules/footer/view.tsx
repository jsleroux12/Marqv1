import { FooterData } from "./schema";
import Link from "next/link";
import Image from "next/image";

export function FooterView({ data }: { data: unknown }) {
  const footer = data as FooterData;

  return (
    <footer className="border-t bg-muted/50">
      <div className="container-custom">
        <div className="grid gap-8 py-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            {footer.logo ? (
              <Image src={footer.logo} alt={footer.logoText || "Logo"} width={120} height={40} className="h-10 w-auto" />
            ) : footer.logoText ? (
              <h3 className="text-xl font-bold">{footer.logoText}</h3>
            ) : (
              <h3 className="text-xl font-bold">Logo</h3>
            )}
            {footer.description && (
              <p className="text-sm text-muted-foreground">{footer.description}</p>
            )}
          </div>

          {footer.columns.map((column, index) => (
            <div key={index} className="space-y-4">
              <h4 className="font-semibold">{column.title}</h4>
              <ul className="space-y-2">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {(footer.socialLinks.length > 0 || footer.copyright) && (
          <div className="border-t py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {footer.socialLinks.length > 0 && (
                <div className="flex gap-4">
                  {footer.socialLinks.map((link, index) => (
                    <Link
                      key={index}
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      aria-label={link.label}
                    >
                      {link.icon || link.label}
                    </Link>
                  ))}
                </div>
              )}
              {footer.copyright && (
                <p className="text-sm text-muted-foreground">{footer.copyright}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}

