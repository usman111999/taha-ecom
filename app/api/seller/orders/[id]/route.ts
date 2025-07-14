import { NextRequest, NextResponse } from "next/server";
import { getServerSessionWithAuth, checkSellerAuth } from "@/lib/auth-utils";
import dbConnect from "@/lib/mongodb";
import Order from "@/models/Order";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSessionWithAuth();

    if (!checkSellerAuth(session)) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    await dbConnect();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sellerId = (session as any).user.id;

    const order = await Order.findOne({ _id: id, sellerId })
      .populate("productId", "title image price description")
      .populate("sellerId", "storeName email");

    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    // Privacy protection functions
    const maskEmail = (email: string) => {
      const [localPart, domain] = email.split("@");
      if (localPart.length <= 2) return email;
      return (
        localPart.charAt(0) +
        "*".repeat(localPart.length - 2) +
        localPart.charAt(localPart.length - 1) +
        "@" +
        domain
      );
    };

    const maskPhone = (phone: string) => {
      if (phone.length <= 4) return phone;
      return "*".repeat(phone.length - 4) + phone.slice(-4);
    };

    const maskName = (name: string) => {
      const parts = name.split(" ");
      return parts
        .map((part) => {
          if (part.length <= 2) return part;
          return (
            part.charAt(0) +
            "*".repeat(part.length - 2) +
            part.charAt(part.length - 1)
          );
        })
        .join(" ");
    };

    const maskAddress = (address: string) => {
      const words = address.split(" ");
      return words
        .map((word, index) => {
          if (index === 0 || word.length <= 2) return word;
          return word.charAt(0) + "*".repeat(word.length - 1);
        })
        .join(" ");
    };

    // Create privacy-protected order object
    const protectedOrder = {
      ...order.toObject(),
      buyerName: maskName(order.buyerName),
      buyerEmail: maskEmail(order.buyerEmail),
      buyerPhone: maskPhone(order.buyerPhone),
      buyerAddress: maskAddress(order.buyerAddress),
    };

    return NextResponse.json(protectedOrder);
  } catch (error) {
    console.error("Error fetching order details:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
