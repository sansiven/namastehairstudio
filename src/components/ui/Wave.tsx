// A wavy edge between two sections.
//   from = colour of the section above, to = colour of the section below.

const colours = {
  ivory: { background: "bg-ivory", fill: "fill-ivory" },
  cream: { background: "bg-cream", fill: "fill-cream" },
  ink: { background: "bg-ink", fill: "fill-ink" },
  champagne: { background: "bg-champagne", fill: "fill-champagne" },
  gold: { background: "bg-gold", fill: "fill-gold" },
};

// Four different curves so repeated waves do not look identical.
const curves = [
  "M0,70 C200,10 420,120 700,60 C980,0 1200,110 1440,40 L1440,120 L0,120 Z",
  "M0,50 C240,120 480,0 740,60 C1000,120 1220,20 1440,70 L1440,120 L0,120 Z",
  "M0,60 C220,0 460,120 720,50 C980,-10 1220,100 1440,30 L1440,120 L0,120 Z",
  "M0,40 C240,110 480,10 740,70 C1000,120 1220,20 1440,60 L1440,120 L0,120 Z",
];

type Props = {
  from: keyof typeof colours;
  to: keyof typeof colours;
  curve?: 1 | 2 | 3 | 4;
};

export default function Wave({ from, to, curve = 1 }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`block h-12 w-full md:h-24 ${colours[from].background}`}
    >
      <path d={curves[curve - 1]} className={colours[to].fill} />
    </svg>
  );
}
