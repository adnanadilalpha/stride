export function TrustStrip() {
  const items = [
    { label: "Athlete-tested", value: "42 wear testers" },
    { label: "Average rating", value: "4.8 / 5" },
    { label: "Size exchanges", value: "Free in 30 days" },
    { label: "Dispatch time", value: "< 24h warehouse" },
  ];

  return (
    <section className="border-b border-steel/15 bg-graphite text-chalk">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-steel/20 md:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="bg-graphite px-6 py-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-on-dark-muted">
              {item.label}
            </p>
            <p className="mt-1 font-mono text-sm tabular-nums text-chalk">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
