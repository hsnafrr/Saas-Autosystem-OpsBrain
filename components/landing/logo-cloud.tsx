export function LogoCloud() {
  const logos = [
    { name: "Acme Corp", initial: "A" },
    { name: "TechFlow", initial: "T" },
    { name: "DataSync", initial: "D" },
    { name: "CloudOps", initial: "C" },
    { name: "AIStack", initial: "AI" },
    { name: "ScaleUp", initial: "S" },
  ]

  return (
    <section className="border-y border-border bg-secondary/30 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8">TRUSTED BY AI TEAMS AT</p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center gap-2 text-muted-foreground/60 hover:text-muted-foreground transition-colors"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded bg-muted text-xs font-bold">
                {logo.initial}
              </div>
              <span className="text-lg font-semibold">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
