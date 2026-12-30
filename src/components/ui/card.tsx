import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-stone-200/90 bg-white text-[#141610] shadow-2xs",
        className
      )}
      {...props}
    />
  );
}
