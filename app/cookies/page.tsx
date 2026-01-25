import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function CookiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">Cookie Politik</h1>
            <p className="text-muted-foreground">Sidst opdateret: Januar 2024</p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">Hvad er cookies?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Cookies er små tekstfiler, der gemmes på din enhed, når du besøger en hjemmeside. De bruges til at huske dine præferencer og forbedre din oplevelse på vores hjemmeside.
              </p>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">Hvilke cookies bruger vi?</h2>
              
              <h3 className="mb-2 mt-4 text-lg font-semibold text-foreground">Nødvendige cookies</h3>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Disse cookies er nødvendige for, at hjemmesiden kan fungere korrekt. De kan ikke deaktiveres.
              </p>
              
              <h3 className="mb-2 text-lg font-semibold text-foreground">Funktionelle cookies</h3>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Disse cookies husker dine præferencer, såsom sprog og login-status, for at give dig en bedre oplevelse.
              </p>
              
              <h3 className="mb-2 text-lg font-semibold text-foreground">Analytiske cookies</h3>
              <p className="text-muted-foreground leading-relaxed">
                Vi bruger analytiske cookies til at forstå, hvordan besøgende bruger vores hjemmeside, så vi kan forbedre den.
              </p>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">Hvordan administrerer du cookies?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Du kan til enhver tid ændre eller trække dit samtykke til cookies tilbage. De fleste browsere giver dig mulighed for at blokere eller slette cookies via indstillingerne. Bemærk, at blokering af visse cookies kan påvirke hjemmesidens funktionalitet.
              </p>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">Tredjepartscookies</h2>
              <p className="text-muted-foreground leading-relaxed">
                Vi kan bruge tredjepartstjenester, der sætter deres egne cookies. Dette inkluderer betalingsudbydere og analyseprogrammer. Disse tredjeparter har deres egne privatlivspolitikker.
              </p>
            </section>

            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">Kontakt</h2>
              <p className="text-muted-foreground leading-relaxed">
                Har du spørgsmål om vores brug af cookies, kan du kontakte os på:{" "}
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
