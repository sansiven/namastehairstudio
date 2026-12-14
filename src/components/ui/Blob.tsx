// A soft organic shape for the background. Size and position come from
// className, e.g. <Blob className="-right-32 -top-24 h-96 w-96" />

export default function Blob({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      className={`pointer-events-none absolute animate-float ${className}`}
    >
      <path
        d="M421,92 C520,150 580,260 540,360 C500,460 380,560 270,530 C160,500 80,400 90,290 C100,180 200,60 310,50 C350,46 390,70 421,92Z"
        className="fill-sand-200"
        opacity="0.75"
      />
    </svg>
  );
}
