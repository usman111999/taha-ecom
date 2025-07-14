import { NextRequest, NextResponse } from "next/server";
import { getServerSessionWithAuth, checkSellerAuth } from "@/lib/auth-utils";
import dbConnect from "@/lib/mongodb";
import Order from "@/models/Order";
import Wallet from "@/models/Wallet";
import WalletTransaction from "@/models/WalletTransaction";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSessionWithAuth();

    if (!checkSellerAuth(session)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const { id: orderId } = await params;
    const sellerId = (session as any).user.id;

    // Find the order and verify it belongs to this seller
    const order = await Order.findById(orderId);
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (order.sellerId.toString() !== sellerId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    if (order.status !== "pending") {
      return NextResponse.json(
        { error: "Order is not in pending status" },
        { status: 400 }
      );
    }

    // Get seller's wallet
    let wallet = await Wallet.findOne({ sellerId });
    if (!wallet) {
      // Create wallet if it doesn't exist
      wallet = new Wallet({
        sellerId,
        balance: 0,
        pendingBalance: 0,
        totalEarned: 0,
      });
      await wallet.save();
    }

    // Check if seller has sufficient balance
    if (wallet.balance < order.totalAmount) {
      return NextResponse.json(
        {
          error: "Insufficient funds",
          message: "Please add funds to your wallet to proceed with this order",
          requiredAmount: order.totalAmount,
          availableBalance: wallet.balance,
        },
        { status: 400 }
      );
    }

    // Calculate commission (10% of total amount)
    const commission = order.totalAmount * 0.1;
    const sellerAmount = order.totalAmount + commission;

    // Deduct product amount from available balance
    wallet.balance -= order.totalAmount;
    // Add total amount (product + commission) to pending balance
    wallet.pendingBalance += sellerAmount;
    await wallet.save();

    // Create transaction record for deduction
    const deductionTransaction = new WalletTransaction({
      sellerId,
      type: "order_processing",
      amount: order.totalAmount,
      status: "completed",
      description: `Order: $${
        order.totalAmount
      } + Commission: $${commission.toFixed(
        2
      )} = Pending: $${sellerAmount.toFixed(2)}`,
      orderId: order._id,
    });
    await deductionTransaction.save();

    // Update order status
    order.status = "on_the_way";
    await order.save();

    return NextResponse.json({
      message: "Order processed successfully",
      order: order,
      wallet: {
        balance: wallet.balance,
        pendingBalance: wallet.pendingBalance,
      },
    });
  } catch (error) {
    console.error("Error processing order:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
