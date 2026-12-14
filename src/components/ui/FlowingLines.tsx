// Two thin curved lines, echoing the swoosh under the logo tagline.
// Colour comes from the text colour, position from className, e.g.
//   <FlowingLines className="inset-x-0 bottom-5 h-52 w-full text-gold-soft" />

export default function FlowingLines({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 400"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute animate-drift ${className}`}
    >
      <path
        d="M-20,260 C220,120 420,340 700,230 C960,130 1180,300 1460,160"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.6"
      />
      <path
        d="M-20,300 C240,170 440,380 720,270 C980,170 1200,340 1460,210"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.4"
      />
    </svg>
  );
}
