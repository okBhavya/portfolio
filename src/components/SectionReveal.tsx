import React from "react";

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function SectionReveal({ children, className = "" }: SectionRevealProps) {
  return <div className={className}>{children}</div>;
}
