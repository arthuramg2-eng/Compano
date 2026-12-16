interface Props {
  eyebrow: string
  title: string
  subtitle: string
}

export default function ModelsPageHero({ eyebrow, title, subtitle }: Props) {
  return (
    <section className="bg-white pt-[72px] px-5 lg:px-12">
      <div className="max-w-[1400px] mx-auto pt-10 lg:pt-16 pb-10 lg:pb-14">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1
          className="font-display text-ink whitespace-pre-line mb-6"
          style={{ fontSize: 'clamp(38px, 5vw, 76px)', lineHeight: 1.04 }}
        >
          {title}
        </h1>
        <p className="font-sans text-muted text-[18px] lg:text-[20px] leading-[1.6] max-w-[640px]">
          {subtitle}
        </p>
      </div>
    </section>
  )
}
