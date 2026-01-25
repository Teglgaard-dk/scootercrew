import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { datalixApi } from "@/lib/datalix";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: Request) {
  const body = await req.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature || !webhookSecret) {
    return NextResponse.json(
      { error: "Missing signature or webhook secret" },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json(
      { error: "Webhook signature verification failed" },
      { status: 400 }
    );
  }

  // Handle the event
  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      
      // Only process if payment is successful
      if (session.payment_status === "paid") {
        const customerEmail = session.customer_details?.email;
        const metadata = session.metadata;
        
        if (customerEmail && metadata?.productId) {
          try {
            // Create server via Datalix API
            const order = await datalixApi.createOrder({
              productId: metadata.productId,
              customerEmail: customerEmail,
              hostname: `server-${Date.now()}`,
              paymentReference: session.id,
            });
            
            console.log("Datalix order created:", order);
          } catch (error) {
            console.error("Failed to create Datalix order:", error);
            // You might want to handle this differently in production
            // e.g., send an alert, retry, or mark for manual review
          }
        }
      }
      break;
    }

    case "customer.subscription.created": {
      const subscription = event.data.object as Stripe.Subscription;
      console.log("New subscription created:", subscription.id);
      break;
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      console.log("Subscription cancelled:", subscription.id);
      // Here you could suspend/delete the VPS via Datalix API
      break;
    }

    case "invoice.payment_failed": {
      const invoice = event.data.object as Stripe.Invoice;
      console.log("Payment failed for invoice:", invoice.id);
      // Here you could send a warning email or suspend service
      break;
    }

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}
