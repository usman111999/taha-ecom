import { NextRequest, NextResponse } from "next/server";
import { getServerSessionWithAuth, checkAdminAuth } from "@/lib/auth-utils";
import dbConnect from "@/lib/mongodb";
import Order from "@/models/Order";
import Product from "@/models/Product";

export async function GET() {
  try {
    const session = await getServerSessionWithAuth();

    if (!checkAdminAuth(session)) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const orders = await Order.find()
      .populate("sellerId", "storeName email")
      .populate("productId", "title image price")
      .sort({ createdAt: -1 });

    return NextResponse.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSessionWithAuth();

    if (!checkAdminAuth(session)) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const {
      sellerId,
      productId,
      quantity,
      buyerName,
      buyerEmail,
      buyerPhone,
      buyerAddress,
    } = await request.json();

    if (
      !sellerId ||
      !productId ||
      !quantity ||
      !buyerName ||
      !buyerEmail ||
      !buyerPhone ||
      !buyerAddress
    ) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    await dbConnect();

    // Get product details
    const product = await Product.findById(productId);
    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    // Calculate totals
    const totalAmount = product.price * quantity;
    const commission = totalAmount * 0.15; // 15% commission

    const order = new Order({
      sellerId,
      productId,
      quantity,
      totalAmount,
      commission,
      buyerName,
      buyerEmail,
      buyerPhone,
      buyerAddress,
      status: "pending",
      paymentStatus: "pending",
    });

    await order.save();

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
