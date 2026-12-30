import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141610] disabled:pointer-events-none disabled:opacity-50 min-h-[44px] cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-[#181a14] text-white hover:bg-stone-800",
        primary: "bg-[#d9f25c] text-[#141610] hover:bg-[#cde944]",
        outline:
          "border border-stone-300 bg-white text-[#141610] hover:bg-[#f2f1ea]",
        ghost: "text-stone-700 hover:bg-stone-100",
      },
      size: {
        default: "px-5 py-2.5",
        sm: "px-3.5 py-1.5 text-xs min-h-[36px]",
        lg: "px-7 py-3 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
