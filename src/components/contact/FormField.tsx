import type { ReactNode } from "react";

// A label above a form control. Pass the control as children and give
// it the same `id` as the `htmlFor` you set here.
export default function FormField({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[15px] font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}
