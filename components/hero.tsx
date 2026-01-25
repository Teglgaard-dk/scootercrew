import { Button } from "@/components/ui/button"
import { ArrowRight, Shield } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>
      
      <div className="container mx-auto max-w-7xl px-4 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4 text-primary" />
            DDoS Beskyttelse Inkluderet
          </div>
          
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Virtuel Privat
            <span className="block text-primary">Server Hosting</span>
          </h1>
          
          <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Professionel VPS hosting med AMD Ryzen 9 CPU, ultrahurtig NVMe SSD storage og DDoS beskyttelse. 
            Øjeblikkelig opsætning og support fra AstralHosting.
          </p>
          
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="group gap-2 bg-primary px-8 text-primary-foreground transition-all duration-300 hover:bg-primary/80 hover:shadow-lg hover:shadow-primary/25 active:scale-95">
              Se VPS Planer
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="border-border bg-transparent px-8 text-foreground transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:text-primary active:scale-95">
              Kontakt Support
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
