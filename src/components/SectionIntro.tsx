type SectionIntroProps = {
  eyebrow: string;
  title: string;
  align?: 'left' | 'center';
};

export function SectionIntro({ eyebrow, title, align = 'left' }: SectionIntroProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="mb-3 inline-flex rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-sky-300">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-[-0.06em] text-white md:text-5xl">{title}</h2>
    </div>
  );
}
