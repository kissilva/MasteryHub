import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-learn)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer min-h-[44px] px-4 py-2",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--ink-primary)] text-[var(--bg-surface)] hover:opacity-90 shadow-xs",
        learn:
          "bg-[var(--accent-learn)] text-white hover:bg-[var(--accent-learn-hover)] shadow-xs",
        read: "bg-[var(--accent-read)] text-white hover:bg-[var(--accent-read-hover)] shadow-xs",
        secondary:
          "bg-[var(--bg-muted)] text-[var(--ink-primary)] hover:opacity-90 border border-[var(--border-subtle)]",
        outline:
          "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]",
        ghost:
          "text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]",
        amber:
          "bg-[var(--accent-queue)] text-white hover:bg-[var(--accent-queue-hover)] shadow-xs",
        destructive:
          "bg-[var(--accent-danger)] text-white hover:opacity-90",
      },
      size: {
        default: "min-h-[44px] px-4 py-2",
        sm: "min-h-[44px] px-3.5 text-sm",
        icon: "h-11 w-11 min-h-[44px] min-w-[44px] p-0",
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

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = "Button";
