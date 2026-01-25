"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { Check, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BUDGET_PLANS, PERFORMANCE_PLANS, type Product } from "@/lib/products";

// Dynamically import Checkout to avoid SSR issues with Stripe
const Checkout = dynamic(() => import("@/components/checkout"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[400px] items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  ),
});

export function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<Product | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleOrderClick = (plan: Product) => {
    setSelectedPlan(plan);
    setIsDialogOpen(true);
  };

  const formatPrice = (priceInCents: number) => {
    return Math.round(priceInCents / 100);
  };

  return (
    <>
      {/* Budget VPS Section */}
      <section id="budget-vps" className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Budget VPS
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Pålidelig VPS hosting til en overkommelig pris. Perfekt til mindre
              projekter og udviklingsmiljøer.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BUDGET_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`group relative rounded-xl border p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 ${
                  plan.popular
                    ? "border-primary bg-primary/5 hover:bg-primary/10"
                    : "border-border bg-card hover:border-primary/50 hover:bg-card/80"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Populær
                  </div>
                )}

                <div className="mb-2">
                  <span className="text-lg font-bold text-foreground">
                    {plan.name}
                  </span>
                </div>

                <div className="mb-4">
                  <span className="text-2xl font-bold text-primary">
                    {formatPrice(plan.priceInCents)} kr
                  </span>
                  <span className="text-sm text-muted-foreground">/måned</span>
                </div>

                <ul className="mb-6 space-y-3">
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    {plan.cores} Kerner
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    {plan.ram} GB Hukommelse
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    {plan.storage} GB NVMe SSD
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    {plan.traffic} TB Trafik
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    DDoS Beskyttelse
                  </li>
                </ul>

                <Button
                  onClick={() => handleOrderClick(plan)}
                  className="w-full bg-primary text-primary-foreground transition-all duration-300 hover:bg-primary/80 hover:shadow-md hover:shadow-primary/25 active:scale-95"
                >
                  Bestil Nu
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance VPS Section */}
      <section id="performance-vps" className="bg-secondary/20 py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Performance VPS
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              AMD Ryzen-drevet VPS med maksimal ydeevne. Ideel til krævende
              applikationer og produktionsmiljøer.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PERFORMANCE_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`group relative rounded-xl border p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 ${
                  plan.popular
                    ? "border-primary bg-primary/5 hover:bg-primary/10"
                    : "border-border bg-card hover:border-primary/50 hover:bg-card/80"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Populær
                  </div>
                )}

                <div className="mb-2">
                  <span className="text-lg font-bold text-foreground">
                    {plan.name}
                  </span>
                </div>

                <div className="mb-2">
                  <span className="inline-block rounded bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                    AMD Ryzen
                  </span>
                </div>

                <div className="mb-4">
                  <span className="text-2xl font-bold text-primary">
                    {formatPrice(plan.priceInCents)} kr
                  </span>
                  <span className="text-sm text-muted-foreground">/måned</span>
                </div>

                <ul className="mb-6 space-y-3">
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    {plan.cores} Kerner
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    {plan.ram} GB Hukommelse
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    {plan.storage} GB NVMe SSD
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    {plan.traffic} TB Trafik
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    DDoS Beskyttelse
                  </li>
                </ul>

                <Button
                  onClick={() => handleOrderClick(plan)}
                  className="w-full bg-primary text-primary-foreground transition-all duration-300 hover:bg-primary/80 hover:shadow-md hover:shadow-primary/25 active:scale-95"
                >
                  Bestil Nu
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stripe Checkout Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Bestil {selectedPlan?.name}</DialogTitle>
            <DialogDescription>
              {formatPrice(selectedPlan?.priceInCents || 0)} kr/måned -{" "}
              {selectedPlan?.cores} Kerner, {selectedPlan?.ram} GB RAM,{" "}
              {selectedPlan?.storage} GB NVMe SSD
            </DialogDescription>
          </DialogHeader>

          {selectedPlan && <Checkout productId={selectedPlan.id} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
