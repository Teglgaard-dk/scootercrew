import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function SuccessPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4 py-20">
        <div className="mx-auto max-w-md text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-green-500/10 p-4">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
          </div>
          
          <h1 className="mb-4 text-3xl font-bold text-foreground">
            Tak for din bestilling!
          </h1>
          
          <p className="mb-6 text-muted-foreground">
            Din VPS server bliver nu opsat. Du modtager en email med dine 
            login-oplysninger inden for få minutter.
          </p>
          
          <div className="space-y-3">
            <Button asChild className="w-full">
              <Link href="/">Tilbage til forsiden</Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/kontakt">Kontakt support</Link>
            </Button>
          </div>
          
          <p className="mt-8 text-sm text-muted-foreground">
            Har du spørgsmål? Kontakt os på{" "}
            <a 
              href="mailto:support@astralhosting.dk" 
              className="text-primary hover:underline"
            >
              support@astralhosting.dk
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
