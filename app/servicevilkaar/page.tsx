import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function ServicevilkaarPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">Servicevilkår</h1>
            <p className="text-muted-foreground">Sidst opdateret: Januar 2024</p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">1. Accept af vilkår</h2>
              <p className="text-muted-foreground leading-relaxed">
                Ved at bruge StarHostings tjenester accepterer du disse servicevilkår. Hvis du ikke accepterer vilkårene, bedes du undlade at bruge vores tjenester.
              </p>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">2. Tjenester</h2>
              <p className="text-muted-foreground leading-relaxed">
                StarHosting leverer VPS hosting-tjenester. Vi bestræber os på at levere stabil og pålidelig hosting med 99.9% oppetidsgaranti. Planlagt vedligeholdelse vil blive varslet minimum 48 timer i forvejen.
              </p>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">3. Brugsregler</h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Du må ikke bruge vores tjenester til:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                <li>Ulovlige aktiviteter</li>
                <li>Distribution af malware eller skadelig software</li>
                <li>Spam eller massemail uden samtykke</li>
                <li>Krænkelse af ophavsret</li>
                <li>Aktiviteter der kan skade vores netværk eller andre brugere</li>
              </ul>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">4. Betaling</h2>
              <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                <li>Alle priser er angivet i danske kroner (DKK) inklusiv moms</li>
                <li>Betaling opkræves forud for den valgte periode</li>
                <li>Ved manglende betaling kan tjenesten suspenderes</li>
                <li>Refusion gives ikke for ubrugt tid, medmindre andet er aftalt</li>
              </ul>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">5. Ansvar</h2>
              <p className="text-muted-foreground leading-relaxed">
                StarHosting er ansvarlig for at levere de aftalte tjenester. Vi er ikke ansvarlige for tab af data - du er selv ansvarlig for at tage backup af dine data. Vi anbefaler regelmæssige backups.
              </p>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">6. Opsigelse</h2>
              <p className="text-muted-foreground leading-relaxed">
                Du kan opsige din tjeneste til enhver tid via dit kontrolpanel eller ved at kontakte support. Ved overtrædelse af disse vilkår forbeholder vi os retten til at suspendere eller opsige din konto uden varsel.
              </p>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">7. Ændringer</h2>
              <p className="text-muted-foreground leading-relaxed">
                Vi forbeholder os retten til at ændre disse vilkår. Væsentlige ændringer vil blive varslet via email minimum 30 dage før de træder i kraft.
              </p>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">8. Kontakt</h2>
              <p className="text-muted-foreground leading-relaxed">
                Har du spørgsmål til vores servicevilkår, kan du kontakte os på:{" "}
                <a href="mailto:kundeservice@astralhoasting.dk" className="text-primary hover:underline">
                  kundeservice@astralhoasting.dk
                </a>
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
