import { NextResponse } from "next/server";
import { getServerSessionWithAuth, checkSellerAuth } from "@/lib/auth-utils";
import dbConnect from "@/lib/mongodb";

import Order from "@/models/Order";

export async function GET() {
  try {
    const session = await getServerSessionWithAuth();

    if (!checkSellerAuth(session)) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const sellerId = (session as { user: { id: string } }).user.id;

    console.log("Fetching orders for seller:", sellerId);

    // Ensure Product model is loaded before populating
    await import("@/models/Product");

    const orders = await Order.find({ sellerId })
      .populate("productId", "title image price")
      .sort({ createdAt: -1 });

    console.log("Found orders:", orders.length, "for seller:", sellerId);
    console.log(
      "Order statuses:",
      orders.map((o) => ({ id: o._id, status: o.status }))
    );

    // Convert ObjectIds to strings to ensure proper JSON serialization
    const serializedOrders = orders.map((order) => ({
      ...order.toObject(),
      _id: order._id.toString(),
    }));

    return NextResponse.json(serializedOrders);
  } catch (error) {
    console.error("Error fetching seller orders:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
