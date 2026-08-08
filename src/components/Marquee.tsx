type MarqueeProps = {
  items: string[];
  separator?: string;
  speed?: "fast" | "normal" | "slow";
  reverse?: boolean;
  className?: string;
  accentEvery?: number;
};

export function Marquee({
  items,
  separator = "×",
  speed = "normal",
  reverse = false,
  className = "",
  accentEvery = 0,
}: MarqueeProps) {
  const anim = reverse ? "marquee-rev" : speed === "slow" ? "marquee-slow" : "marquee-track";
  const loop = [...items, ...items, ...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden>
      <div className={`flex w-max items-center ${anim}`}>
        {loop.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className={accentEvery && i % accentEvery === 0 ? "text-acid" : undefined}>
              {item}
            </span>
            <span className="mx-6 text-muted-foreground sm:mx-10">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
