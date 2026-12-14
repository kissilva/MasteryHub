import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium border whitespace-nowrap",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--bg-muted)] text-[var(--ink-secondary)] border-[var(--border-subtle)]",
        learn:
          "bg-[var(--accent-learn-soft)] text-[var(--accent-learn-ink)] border-[var(--accent-learn-border)]",
        indigo:
          "bg-[var(--accent-learn-soft)] text-[var(--accent-learn-ink)] border-[var(--accent-learn-border)]",
        read: "bg-[var(--accent-read-soft)] text-[var(--accent-read-ink)] border-[var(--accent-read-border)]",
        teal: "bg-[var(--accent-read-soft)] text-[var(--accent-read-ink)] border-[var(--accent-read-border)]",
        amber:
          "bg-[var(--accent-queue-soft)] text-[var(--accent-queue-ink)] border-[var(--accent-queue-border)]",
        emerald:
          "bg-[var(--accent-done-soft)] text-[var(--accent-done-ink)] border-[var(--accent-done-border)]",
        done: "bg-[var(--accent-done-soft)] text-[var(--accent-done-ink)] border-[var(--accent-done-border)]",
        rose: "bg-[var(--accent-danger-soft)] text-[var(--accent-danger-ink)] border-[var(--accent-danger-border)]",
        solidLearn:
          "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]",
        solidRead:
          "bg-[var(--accent-read)] text-white border-[var(--accent-read)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
