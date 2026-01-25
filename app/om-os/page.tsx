import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Star, Shield, Zap, Users, Server, Clock } from "lucide-react"

export default function OmOsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="mb-12 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Star className="h-8 w-8 text-primary" />
            </div>
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">Om AstralHosting</h1>
            <p className="text-lg text-muted-foreground">
              Din pålidelige partner inden for VPS hosting
            </p>
          </div>

          <div className="mb-16 space-y-6 text-muted-foreground">
            <p className="text-lg leading-relaxed">
              AstralHosting blev grundlagt med en simpel mission: at levere hurtig, pålidelig og prisvenlig VPS hosting til danske virksomheder og privatpersoner. Vi tilbyder premium hosting til konkurrencedygtige priser.
            </p>
            <p className="leading-relaxed">
              Vores infrastruktur er bygget på de nyeste AMD Ryzen 9 processorer og ultrahurtige NVMe SSD-drev, hvilket sikrer optimal ydeevne for alle vores kunder. Med europæiske datacenter-faciliteter får du redundant strømforsyning og netværksforbindelser for maksimal oppetid.
            </p>
            <p className="leading-relaxed">
              Vi er stolte af vores kundeservice, der er tilgængelig via email og Discord. Vores team af erfarne teknikere står klar til at hjælpe dig med alt fra opsætning til fejlfinding.
            </p>
          </div>

          <h2 className="mb-8 text-center text-2xl font-bold text-foreground">Vores Værdier</h2>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Zap,
                title: "Hastighed",
                description: "Vi investerer i den nyeste hardware for at sikre maksimal ydeevne."
              },
              {
                icon: Shield,
                title: "Sikkerhed",
                description: "Avanceret DDoS-beskyttelse og sikkerhedsovervågning døgnet rundt."
              },
              {
                icon: Users,
                title: "Kundefokus",
                description: "Din succes er vores succes. Vi er her for at hjælpe dig."
              },
              {
                icon: Server,
                title: "Pålidelighed",
                description: "99.9% oppetidsgaranti på alle vores tjenester."
              },
              {
                icon: Clock,
                title: "Hurtig Support",
                description: "Svar inden for få timer via email eller Discord."
              },
              {
                icon: Star,
                title: "Kvalitet",
                description: "Vi går aldrig på kompromis med kvaliteten af vores tjenester."
              },
            ].map((value) => (
              <div 
                key={value.title}
                className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-all duration-300 group-hover:bg-primary/20">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-xl border border-border bg-card p-8 text-center">
            <h2 className="mb-4 text-2xl font-bold text-foreground">Kontakt Os</h2>
            <p className="mb-4 text-muted-foreground">
              Har du spørgsmål eller brug for hjælp? Vi er her for dig.
            </p>
            <a 
              href="mailto:support@astralhosting.dk"
              className="text-lg font-medium text-primary transition-colors hover:underline"
            >
              support@astralhosting.dk
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
