import { Monitor, Zap, Cpu, Network } from "lucide-react"

const features = [
  {
    icon: Monitor,
    title: "OS Billeder",
    description: "Vælg mellem forskellige Linux distributioner som Ubuntu, Debian og AlmaLinux.",
  },
  {
    icon: Zap,
    title: "Øjeblikkelig Opsætning",
    description: "Din VPS er klar på under 60 sekunder efter bestilling.",
  },
  {
    icon: Cpu,
    title: "Høj Ydeevne",
    description: "AMD Ryzen 9 CPU og NVMe SSD for maksimal hastighed.",
  },
  {
    icon: Network,
    title: "EU Datacentre",
    description: "Europæiske datacentre med lav latency og høj tilgængelighed.",
  },
]

export function Features() {
  return (
    <section id="features" className="border-t border-border bg-card/50 py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:scale-[1.02] hover:border-primary/50 hover:bg-card/80 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:shadow-md group-hover:shadow-primary/20">
                <feature.icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
