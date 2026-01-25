"use client";

import { useCallback, useState, useEffect } from "react";
import {
  EmbeddedCheckout,
  EmbeddedCheckoutProvider,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { Loader2, AlertCircle } from "lucide-react";

import { startCheckoutSession } from "@/app/actions/stripe";

interface CheckoutProps {
  productId: string;
  customerEmail?: string;
}

export default function Checkout({ productId, customerEmail }: CheckoutProps) {
  const [stripePromise, setStripePromise] = useState<ReturnType<typeof loadStripe> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    if (publishableKey) {
      setStripePromise(loadStripe(publishableKey));
    } else {
      setError("Stripe er ikke konfigureret. Kontakt support.");
    }
  }, []);

  const fetchClientSecret = useCallback(async () => {
    try {
      const secret = await startCheckoutSession(productId, customerEmail);
      if (!secret) {
        throw new Error("Kunne ikke oprette checkout session");
      }
      return secret;
    } catch (err) {
      console.error("[v0] Checkout error:", err);
      setError("Der opstod en fejl. Prøv igen senere.");
      throw err;
    }
  }, [productId, customerEmail]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <AlertCircle className="h-12 w-12 text-destructive" />
        <p className="text-muted-foreground">{error}</p>
      </div>
    );
  }

  if (!stripePromise) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div id="checkout" className="w-full">
      <EmbeddedCheckoutProvider
        stripe={stripePromise}
        options={{ fetchClientSecret }}
      >
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
}
