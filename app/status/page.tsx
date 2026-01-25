import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CheckCircle, Server, Network, Shield, Database } from "lucide-react"

const services = [
  { name: "VPS Servere", status: "operational", icon: Server },
  { name: "Netværk", status: "operational", icon: Network },
  { name: "DDoS Beskyttelse", status: "operational", icon: Shield },
  { name: "Kontrolpanel", status: "operational", icon: Database },
]

export default function StatusPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">System Status</h1>
            <p className="text-lg text-muted-foreground">
              Realtidsstatus for alle StarHosting tjenester
            </p>
          </div>

          <div className="mb-8 rounded-xl border border-green-500/30 bg-green-500/10 p-6 text-center">
            <div className="mb-2 flex items-center justify-center gap-2">
              <CheckCircle className="h-6 w-6 text-green-500" />
              <span className="text-xl font-bold text-green-500">Alle systemer operationelle</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Sidst opdateret: {new Date().toLocaleString('da-DK')}
            </p>
          </div>

          <div className="space-y-4">
            {services.map((service) => (
              <div 
                key={service.name}
                className="flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:border-primary/30"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <service.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">{service.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-green-500">Operationel</span>
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h2 className="mb-6 text-xl font-bold text-foreground">Oppetidshistorik (sidste 30 dage)</h2>
            <div className="flex gap-1">
              {Array.from({ length: 30 }).map((_, i) => (
                <div 
                  key={i}
                  className="h-8 flex-1 rounded bg-green-500 transition-all duration-300 hover:bg-green-400"
                  title={`Dag ${30 - i}: 100% oppetid`}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>30 dage siden</span>
              <span>I dag</span>
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Gennemsnitlig oppetid: <span className="font-bold text-green-500">99.99%</span>
            </p>
          </div>

          <div className="mt-12 rounded-xl border border-border bg-card p-6">
            <h2 className="mb-4 text-lg font-bold text-foreground">Planlagt vedligeholdelse</h2>
            <p className="text-muted-foreground">
              Ingen planlagt vedligeholdelse på nuværende tidspunkt.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
