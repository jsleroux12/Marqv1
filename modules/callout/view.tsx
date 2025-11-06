import { CalloutData } from "./schema";
import { cn } from "@/lib/utils";
import { Info, AlertTriangle, CheckCircle, XCircle, AlertCircle } from "lucide-react";

export function CalloutView({ data }: { data: unknown }) {
  const callout = data as CalloutData;

  const variantClasses = {
    info: "bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-950 dark:border-blue-800 dark:text-blue-100",
    warning: "bg-yellow-50 border-yellow-200 text-yellow-900 dark:bg-yellow-950 dark:border-yellow-800 dark:text-yellow-100",
    success: "bg-green-50 border-green-200 text-green-900 dark:bg-green-950 dark:border-green-800 dark:text-green-100",
    error: "bg-red-50 border-red-200 text-red-900 dark:bg-red-950 dark:border-red-800 dark:text-red-100",
    default: "bg-muted border-muted-foreground/20",
  };

  const icons = {
    info: Info,
    warning: AlertTriangle,
    success: CheckCircle,
    error: XCircle,
    default: AlertCircle,
  };

  const Icon = callout.icon ? null : icons[callout.variant || "info"];

  return (
    <section className="section-spacing container-custom">
      <div className={cn("mx-auto max-w-2xl rounded-lg border p-4", variantClasses[callout.variant || "info"])}>
        <div className="flex gap-3">
          {Icon && (
            <Icon className="h-5 w-5 flex-shrink-0 mt-0.5" />
          )}
          <div className="flex-1">
            {callout.title && (
              <h4 className="font-semibold mb-2">{callout.title}</h4>
            )}
            <p className="text-sm">{callout.content}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

