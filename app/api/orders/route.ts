import { NextRequest, NextResponse } from "next/server";
import { getDatalixClient } from "@/lib/datalix";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { productId, customerEmail, hostname } = body;

    if (!productId || !customerEmail) {
      return NextResponse.json(
        {
          success: false,
          error: "Product ID and customer email are required",
        },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerEmail)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid email format",
        },
        { status: 400 }
      );
    }

    const client = getDatalixClient();
    const response = await client.createOrder(productId, customerEmail, hostname);

    if (response.success) {
      return NextResponse.json({
        success: true,
        order: response.data,
        message: "Order created successfully. You will receive an email with your server details.",
      });
    }

    return NextResponse.json(
      {
        success: false,
        error: response.error || "Failed to create order",
      },
      { status: 500 }
    );
  } catch (error) {
    console.error("[v0] Order creation error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get("id");

    const client = getDatalixClient();

    if (orderId) {
      const response = await client.getOrder(orderId);
      if (response.success) {
        return NextResponse.json({
          success: true,
          order: response.data,
        });
      }
      return NextResponse.json(
        {
          success: false,
          error: response.error || "Order not found",
        },
        { status: 404 }
      );
    }

    // Get all orders
    const response = await client.getOrders();
    if (response.success) {
      return NextResponse.json({
        success: true,
        orders: response.data,
      });
    }

    return NextResponse.json(
      {
        success: false,
        error: response.error || "Failed to fetch orders",
      },
      { status: 500 }
    );
  } catch (error) {
    console.error("[v0] Order fetch error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred",
      },
      { status: 500 }
    );
  }
}
