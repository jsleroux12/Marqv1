import { CardData } from "./schema";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function CardView({ data }: { data: unknown }) {
  const card = data as CardData;

  const variantClasses = {
    default: "",
    outline: "border-2",
    elevated: "shadow-lg",
  };

  return (
    <Card className={cn("w-full", variantClasses[card.variant || "default"])}>
      {card.image && (
        <div className="relative aspect-video w-full overflow-hidden rounded-t-lg">
          <Image src={card.image} alt={card.title || "Card image"} fill className="object-cover" />
        </div>
      )}
      {(card.title || card.description) && (
        <CardHeader>
          {card.title && <CardTitle>{card.title}</CardTitle>}
          {card.description && <CardDescription>{card.description}</CardDescription>}
        </CardHeader>
      )}
      {card.cta && (
        <CardFooter>
          <Button asChild>
            <Link href={card.cta.href}>{card.cta.text}</Link>
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}

