import type { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  animated?: boolean;
}

export function GradientText({
  children,
  className = "",
  animated = false,
}: GradientTextProps) {
  return (
    <span
      className={`bg-clip-text text-transparent ${
        animated ? "gradient-text-animated" : "gradient-text"
      } ${className}`}
    >
      {children}
    </span>
  );
}
