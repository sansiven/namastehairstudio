import type { ReactNode } from "react";

const looks = {
  light: "bg-ivory text-body",
  outline: "border border-gold",
};

// A small rounded label, for example "Balayage".
export default function Chip({
  look = "light",
  children,
}: {
  look?: keyof typeof looks;
  children: ReactNode;
}) {
  return (
    <span className={`rounded-full px-5 py-2 text-sm ${looks[look]}`}>
      {children}
    </span>
  );
}
