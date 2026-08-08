type Props = { index: string; title: string; meta: string };

export function SectionHead({ index, title, meta }: Props) {
  return (
    <div className="mb-10 flex items-baseline justify-between gap-4 px-5 sm:px-8 md:px-10 lg:mb-16">
      <div className="flex items-baseline gap-4">
        <span className="display text-acid text-[9vw] leading-none lg:text-[4vw]">{index}</span>
        <span className="label">{title}</span>
      </div>
      <span className="label hidden text-right sm:block">{meta}</span>
    </div>
  );
}
