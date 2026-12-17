import type React from "react";
import { cn } from "@/lib/utils";

interface AnimatedBackgroundProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  variant?: "default" | "subtle";
}

/**
 * Tiled retro background (clipboard, floppy and chart tiles).
 *
 * It used to animate ~70 motion components with their own timers, which cost
 * a lot on first paint and could paint over page content. It is now a single
 * static CSS pattern (`--bg-pattern` in index.css) under the content.
 */
export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({
  children,
  className,
  contentClassName,
  variant = "default",
}) => {
  return (
    <div
      className={cn("relative flex justify-center grow scrollbar", className)}
    >
      <div
        aria-hidden
        className={cn(
          "fixed inset-0 z-0 bg-background bg-(image:--bg-pattern) bg-center pointer-events-none",
          variant === "subtle" && "opacity-50",
        )}
      />
      <div className={cn("absolute z-10", contentClassName)}>{children}</div>
    </div>
  );
};
