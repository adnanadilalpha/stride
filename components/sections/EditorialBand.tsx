export function EditorialBand() {
  return (
    <section
      className="relative overflow-hidden border-y border-border bg-graphite py-12 text-chalk md:py-16"
      aria-label="Brand statement"
    >
      <p
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[clamp(5rem,18vw,14rem)] font-bold uppercase leading-none tracking-tighter text-blueprint/35"
        aria-hidden="true"
      >
        Stride
      </p>
      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <p className="eyebrow-neon">Engineered state of mind</p>
        <p className="mt-3 text-sm leading-relaxed text-on-dark-muted md:text-base">
          Construction you can see. Performance you can trust — built for runners,
          commuters, and trail seekers alike.
        </p>
      </div>
    </section>
  );
}
