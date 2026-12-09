import Link from "next/link";

const sizes = {
  header: {
    script: "text-[34px] md:text-[40px]",
    sub: "text-xs md:text-base",
  },
  footer: {
    script: "text-5xl",
    sub: "text-sm md:text-base",
  },
};

// The "Namaste / Hair Studio" wordmark.
export default function Logo({
  size = "header",
  linked = true,
}: {
  size?: keyof typeof sizes;
  linked?: boolean;
}) {
  const wordmark = (
    <>
      <span className={`font-script ${sizes[size].script}`}>Namaste</span>
      <span
        className={`mt-0.5 font-display uppercase tracking-[0.3em] ${sizes[size].sub}`}
      >
        Hair Studio
      </span>
    </>
  );

  const classes = "flex flex-col leading-none no-underline";
  if (!linked) return <div className={classes}>{wordmark}</div>;

  return (
    <Link href="/" className={classes} aria-label="Namaste Hair Studio, home">
      {wordmark}
    </Link>
  );
}
