import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { shipping, items, subtotal } = body;
    if (!shipping || !items || subtotal == null) {
      return NextResponse.json(
        { error: "Missing shipping, items, or subtotal" },
        { status: 400 }
      );
    }
    // In MVP we just log the order; can be replaced with DB write.
    console.log("Order received:", { shipping, items, subtotal });
    return NextResponse.json({ success: true, message: "Order received" });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
