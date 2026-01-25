import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function PrivatlivspolitikPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">Privatlivspolitik</h1>
            <p className="text-muted-foreground">Sidst opdateret: Januar 2024</p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">1. Introduktion</h2>
              <p className="text-muted-foreground leading-relaxed">
                Hos StarHosting tager vi dit privatliv alvorligt. Denne privatlivspolitik forklarer, hvordan vi indsamler, bruger og beskytter dine personlige oplysninger, når du bruger vores tjenester.
              </p>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">2. Hvilke oplysninger indsamler vi?</h2>
              <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                <li>Kontaktoplysninger (navn, email, telefonnummer)</li>
                <li>Betalingsoplysninger (kreditkortoplysninger behandles sikkert via vores betalingsudbyder)</li>
                <li>Tekniske oplysninger (IP-adresse, browsertype, enhedsoplysninger)</li>
                <li>Brugsdata (hvordan du interagerer med vores tjenester)</li>
              </ul>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">3. Hvordan bruger vi dine oplysninger?</h2>
              <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                <li>At levere og administrere vores hosting-tjenester</li>
                <li>At kommunikere med dig om din konto og vores tjenester</li>
                <li>At behandle betalinger</li>
                <li>At forbedre vores tjenester og brugeroplevelse</li>
                <li>At overholde lovkrav</li>
              </ul>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">4. Deling af oplysninger</h2>
              <p className="text-muted-foreground leading-relaxed">
                Vi sælger aldrig dine personlige oplysninger. Vi deler kun oplysninger med tredjeparter, når det er nødvendigt for at levere vores tjenester (f.eks. betalingsbehandlere) eller når loven kræver det.
              </p>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">5. Datasikkerhed</h2>
              <p className="text-muted-foreground leading-relaxed">
                Vi bruger industristandardkryptering og sikkerhedsforanstaltninger for at beskytte dine data. Vores systemer overvåges kontinuerligt for at sikre den højeste sikkerhed.
              </p>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">6. Dine rettigheder</h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                I henhold til GDPR har du følgende rettigheder:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                <li>Ret til indsigt i dine personlige oplysninger</li>
                <li>Ret til at rette unøjagtige oplysninger</li>
                <li>Ret til at slette dine oplysninger</li>
                <li>Ret til at begrænse behandlingen</li>
                <li>Ret til dataportabilitet</li>
              </ul>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">7. Kontakt</h2>
              <p className="text-muted-foreground leading-relaxed">
                Har du spørgsmål til vores privatlivspolitik, kan du kontakte os på:{" "}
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
