// The small gold underline stroke used under the main heading.

export default function Swoosh({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 24" className={className}>
      <path
        d="M2,16 C60,2 120,22 190,12 C240,5 280,8 318,4"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
