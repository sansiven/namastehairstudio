import type { ReactNode } from "react";

// Centres content and keeps it a comfortable width.
export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-site px-5 md:px-8 ${className}`}>
      {children}
    </div>
  );
}
