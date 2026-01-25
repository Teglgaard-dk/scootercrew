import { NextResponse } from "next/server";
import { getDatalixClient } from "@/lib/datalix";

// Default VPS products based on Datalix offerings
// These are used as fallback if API is unavailable
const defaultProducts = [
  {
    id: "vps-starter",
    name: "Starter VPS",
    description: "Perfekt til små projekter og udvikling",
    price: 29,
    currency: "DKK",
    billing_cycle: "monthly",
    specs: {
      cpu: "2 vCPU AMD Ryzen 9",
      ram: "4 GB DDR4",
      storage: "50 GB NVMe SSD",
      bandwidth: "Unlimited",
      location: "Frankfurt, DE",
    },
    category: "vps",
    available: true,
  },
  {
    id: "vps-business",
    name: "Business VPS",
    description: "Ideel til virksomheder og større applikationer",
    price: 59,
    currency: "DKK",
    billing_cycle: "monthly",
    specs: {
      cpu: "4 vCPU AMD Ryzen 9",
      ram: "8 GB DDR4",
      storage: "100 GB NVMe SSD",
      bandwidth: "Unlimited",
      location: "Frankfurt, DE",
    },
    category: "vps",
    available: true,
    popular: true,
  },
  {
    id: "vps-enterprise",
    name: "Enterprise VPS",
    description: "Maksimal ydeevne til krævende workloads",
    price: 119,
    currency: "DKK",
    billing_cycle: "monthly",
    specs: {
      cpu: "8 vCPU AMD Ryzen 9",
      ram: "16 GB DDR4",
      storage: "200 GB NVMe SSD",
      bandwidth: "Unlimited",
      location: "Frankfurt, DE",
    },
    category: "vps",
    available: true,
  },
];

export async function GET() {
  try {
    const client = getDatalixClient();
    const response = await client.getProducts();

    if (response.success && response.data) {
      return NextResponse.json({
        success: true,
        products: response.data,
        source: "datalix",
      });
    }

    // Fallback to default products if API fails
    return NextResponse.json({
      success: true,
      products: defaultProducts,
      source: "fallback",
    });
  } catch (error) {
    console.error("[v0] Datalix API error:", error);
    // Return fallback products on error
    return NextResponse.json({
      success: true,
      products: defaultProducts,
      source: "fallback",
    });
  }
}
