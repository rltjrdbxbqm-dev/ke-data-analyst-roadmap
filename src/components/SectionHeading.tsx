type SectionHeadingProps = {
  kicker: string;
  title: string;
  description: string;
  center?: boolean;
  inverse?: boolean;
  titleId?: string;
};

export default function SectionHeading({
  kicker,
  title,
  description,
  center = false,
  inverse = false,
  titleId,
}: SectionHeadingProps) {
  return (
    <div className={center ? 'mx-auto mb-12 max-w-3xl text-center' : 'mb-10 max-w-3xl'}>
      <span className={inverse ? 'section-kicker border-white/20 bg-white/10 text-kepco-yellow' : 'section-kicker'}>
        {kicker}
      </span>
      <h2 id={titleId} className={inverse ? 'text-3xl font-bold text-white sm:text-4xl' : 'text-3xl font-bold text-kepco-navy sm:text-4xl'}>
        {title}
      </h2>
      <p className={inverse ? 'mt-4 text-lg leading-8 text-blue-100' : 'mt-4 text-lg leading-8 text-kepco-muted'}>
        {description}
      </p>
    </div>
  );
}
