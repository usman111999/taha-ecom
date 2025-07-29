import { NextRequest, NextResponse } from "next/server";
import { getServerSessionWithAuth, checkAdminAuth } from "@/lib/auth-utils";
import dbConnect from "@/lib/mongodb";
import Order from "@/models/Order";
import Wallet from "@/models/Wallet";
import WalletTransaction from "@/models/WalletTransaction";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSessionWithAuth();

    if (!checkAdminAuth(session)) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const { status } = await request.json();

    if (!["pending", "confirmed", "on_the_way", "delivered"].includes(status)) {
      return NextResponse.json({ message: "Invalid status" }, { status: 400 });
    }

    await dbConnect();

    const order = await Order.findById(id);
    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    // If status is being changed to delivered, handle commission transfer
    if (status === "delivered" && order.status !== "delivered") {
      const sellerId = order.sellerId;

      // Get seller's wallet
      const wallet = await Wallet.findOne({ sellerId });
      if (!wallet) {
        return NextResponse.json(
          { message: "Seller wallet not found" },
          { status: 404 }
        );
      }

      // Calculate commission (15% of total amount)
      const commission = order.totalAmount * 0.15;
      const sellerAmount = order.totalAmount + commission;

      // Transfer from pending to available (pending contains product + commission)
      wallet.pendingBalance -= sellerAmount;
      wallet.balance += sellerAmount;
      wallet.totalEarned += sellerAmount;
      await wallet.save();

      // Create transaction record for delivery
      const deliveryTransaction = new WalletTransaction({
        sellerId,
        type: "order_delivered",
        amount: sellerAmount,
        status: "completed",
        description: `Order delivered: ${
          order.buyerName
        } + Commission: $${commission.toFixed(2)}`,
        orderId: order._id,
      });
      await deliveryTransaction.save();
    }

    order.status = status;
    await order.save();

    return NextResponse.json(
      { message: "Order status updated successfully", order },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating order status:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
