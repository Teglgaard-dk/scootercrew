"use server";

import { PRODUCTS } from "@/lib/products";

export async function startCheckoutSession(productId: string, customerEmail?: string) {
  // Check if Stripe is configured
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("Stripe er ikke konfigureret");
  }

  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) {
    throw new Error(`Produkt med id "${productId}" blev ikke fundet`);
  }

  // Dynamic import to avoid issues when Stripe is not configured
  const Stripe = (await import("stripe")).default;
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  // Create Checkout Sessions from body params.
  const session = await stripe.checkout.sessions.create({
    ui_mode: "embedded",
    redirect_on_completion: "never",
    customer_email: customerEmail,
    line_items: [
      {
        price_data: {
          currency: "dkk",
          product_data: {
            name: product.name,
            description: product.description,
          },
          unit_amount: product.priceInCents,
          recurring: {
            interval: "month",
          },
        },
        quantity: 1,
      },
    ],
    mode: "subscription",
    metadata: {
      productId: product.id,
      cores: product.cores.toString(),
      ram: product.ram.toString(),
      storage: product.storage.toString(),
      traffic: product.traffic.toString(),
    },
  });

  return session.client_secret;
}

export async function getCheckoutSession(sessionId: string) {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("Stripe er ikke konfigureret");
  }

  const Stripe = (await import("stripe")).default;
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  const session = await stripe.checkout.sessions.retrieve(sessionId);
  return {
    status: session.status,
    customerEmail: session.customer_details?.email,
    paymentStatus: session.payment_status,
  };
}
