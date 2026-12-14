// The script, title and intro appear one after another as it scrolls in.
import Reveal from "@/components/ui/Reveal";

const colours = {
  light: { script: "text-gold-deep", title: "text-ink" },
  dark: { script: "text-gold-pale", title: "text-on-dark-heading" },
};

const titleSizes = {
  h1: "text-5xl md:text-6xl",
  h2: "text-4xl md:text-5xl",
};

type Props = {
  script: string;
  title: string;
  intro?: string;
  level?: "h1" | "h2";
  tone?: keyof typeof colours;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  script,
  title,
  intro,
  level = "h2",
  tone = "light",
  align = "left",
  className = "",
}: Props) {
  const Title = level;
  const alignment = align === "center" ? "mx-auto max-w-2xl text-center" : "";

  return (
    <div className={`${alignment} ${className}`}>
      <Reveal>
        <p
          className={`mb-1 font-script text-3xl leading-tight md:text-4xl ${colours[tone].script}`}
        >
          {script}
        </p>
      </Reveal>
      <Reveal delay={120}>
        <Title
          className={`font-display font-medium leading-[1.1] ${titleSizes[level]} ${colours[tone].title}`}
        >
          {title}
        </Title>
      </Reveal>
      {intro && (
        <Reveal delay={240}>
          <p className="mt-3">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
