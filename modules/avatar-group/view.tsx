import { AvatarGroupData } from "./schema";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function AvatarGroupView({ data }: { data: unknown }) {
  const avatarGroup = data as AvatarGroupData;
  const validAvatars = avatarGroup.avatars?.filter((avatar) => avatar.url && avatar.url.trim() !== "") || [];

  if (validAvatars.length === 0) {
    return (
      <section className="section-spacing container-custom">
        <div className="text-center text-muted-foreground py-12">
          Aucun avatar dans le groupe
        </div>
      </section>
    );
  }

  const columnClasses = {
    "2": "grid-cols-2 md:grid-cols-2",
    "3": "grid-cols-2 md:grid-cols-3",
    "4": "grid-cols-2 md:grid-cols-4",
    "5": "grid-cols-2 md:grid-cols-5",
    "6": "grid-cols-3 md:grid-cols-6",
  };

  const sizeClasses = {
    sm: "h-16 w-16",
    md: "h-24 w-24",
    lg: "h-32 w-32",
  };

  return (
    <section className="section-spacing container-custom">
      {avatarGroup.heading && (
        <h2 className="mb-4 text-center text-3xl font-bold">{avatarGroup.heading}</h2>
      )}
      {avatarGroup.description && (
        <p className="mb-12 text-center text-muted-foreground">{avatarGroup.description}</p>
      )}
      <div className={cn("grid gap-6 items-center justify-items-center", columnClasses[avatarGroup.columns || "4"])}>
        {validAvatars.map((avatar, index) => {
          const content = (
            <div className="flex flex-col items-center gap-2 text-center">
              <div className={cn(
                "relative rounded-full overflow-hidden border-2 border-border",
                sizeClasses[avatarGroup.size || "md"]
              )}>
                <Image
                  src={avatar.url}
                  alt={avatar.alt || avatar.name || `Avatar ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
              {avatarGroup.showNames && avatar.name && (
                <div>
                  <div className="font-semibold">{avatar.name}</div>
                  {avatarGroup.showRoles && avatar.role && (
                    <div className="text-sm text-muted-foreground">{avatar.role}</div>
                  )}
                </div>
              )}
            </div>
          );

          if (avatar.href) {
            return (
              <Link
                key={index}
                href={avatar.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                {content}
              </Link>
            );
          }

          return <div key={index}>{content}</div>;
        })}
      </div>
    </section>
  );
}

