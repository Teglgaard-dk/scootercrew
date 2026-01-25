import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Mail, MessageCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
    </svg>
  )
}

export default function KontaktPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">Kontakt Os</h1>
            <p className="text-lg text-muted-foreground">
              Vi er her for at hjælpe dig. Vælg den kontaktmetode der passer dig bedst.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="group rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary/20">
                <Mail className="h-7 w-7 text-primary" />
              </div>
              <h2 className="mb-3 text-xl font-bold text-foreground">Email Support</h2>
              <p className="mb-6 text-muted-foreground">
                Send os en email og vi svarer inden for 24 timer. Perfekt til detaljerede henvendelser.
              </p>
              <Button asChild className="w-full bg-primary text-primary-foreground transition-all duration-300 hover:bg-primary/80 hover:shadow-md">
                <a href="mailto:support@astralhosting.dk">
                  support@astralhosting.dk
                </a>
              </Button>
            </div>

            <div className="group rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:border-[#5865F2]/50 hover:shadow-lg hover:shadow-[#5865F2]/10">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#5865F2]/10 transition-all duration-300 group-hover:bg-[#5865F2]/20">
                <DiscordIcon className="h-7 w-7 text-[#5865F2]" />
              </div>
              <h2 className="mb-3 text-xl font-bold text-foreground">Discord Community</h2>
              <p className="mb-6 text-muted-foreground">
                Få hurtig hjælp fra vores team og community. Ideel til hurtige spørgsmål.
              </p>
              <Button asChild className="w-full bg-[#5865F2] text-white transition-all duration-300 hover:bg-[#4752C4] hover:shadow-md">
                <a href="https://discord.gg/PZj9aeU6SW" target="_blank" rel="noopener noreferrer">
                  Besøg vores Discord
                </a>
              </Button>
            </div>
          </div>

          <div className="mt-12 rounded-xl border border-border bg-card p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">Svartider</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-primary" />
                    <span><strong>Discord:</strong> Typisk inden for få timer</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-primary" />
                    <span><strong>Email:</strong> Inden for 24 timer</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Vores support er tilgængelig på hverdage fra 9:00 til 17:00. 
              For akutte problemer, brug venligst Discord.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
