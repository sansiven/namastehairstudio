// Stand-in for a real photo. When photos arrive, swap this for
// next/image and keep the same shape class.

const tones = {
  light: "bg-sand-200 text-gold-text",
  medium: "bg-sand-300 text-gold-text",
  deep: "bg-sand-400 text-gold-text",
  dark: "bg-ink-soft text-on-dark",
};

type Props = {
  label: string;
  tone?: keyof typeof tones;
  className?: string; // size and shape, e.g. "aspect-[4/5] shape-arch"
};

export default function PhotoSlot({
  label,
  tone = "medium",
  className = "",
}: Props) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      className={`flex items-center justify-center px-2 text-center text-sm ${tones[tone]} ${className}`}
    >
      {label}
    </div>
  );
}
