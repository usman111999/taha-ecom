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
    let transactionPin;
    try {
      const body = await request.text();
      console.log("Raw request body:", body);
      if (!body) {
        return NextResponse.json(
          { error: "Missing request body" },
          { status: 400 }
        );
      }
      const parsed = JSON.parse(body);
      transactionPin = parsed.transactionPin;
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }
    const sellerId = (session as { user: { id: string } }).user.id;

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

    // Validate transaction pin
    const user = await import("@/models/User").then((m) =>
      m.default.findById(sellerId)
    );
    if (!user || !user.transactionPin) {
      return NextResponse.json(
        { error: "No transaction PIN set for this seller" },
        { status: 400 }
      );
    }
    const storedPin = String(user.transactionPin).trim();
    const submittedPin = String(transactionPin || "").trim();

    console.log("Debug PIN verification (proceed order):", {
      userId: sellerId,
      userFound: !!user,
      storedPin: user?.transactionPin,
      submittedPin: transactionPin,
      pinType: typeof user?.transactionPin,
      submittedPinType: typeof transactionPin,
      pinsMatch: user?.transactionPin === transactionPin,
      userEmail: user?.email,
      userRole: user?.role,
      storedPinNormalized: storedPin,
      submittedPinNormalized: submittedPin,
      normalizedPinsMatch: storedPin === submittedPin,
    });

    if (!transactionPin || storedPin !== submittedPin) {
      return NextResponse.json(
        { error: "Invalid transaction PIN" },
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
    order.status = "confirmed";
    order.paymentStatus = "paid";
    await order.save();

    // Ensure Product model is loaded before populating
    await import("@/models/Product");

    // Populate the order with product details before returning
    const populatedOrder = await Order.findById(order._id).populate(
      "productId",
      "title image price"
    );

    return NextResponse.json({
      message: "Order processed successfully",
      order: {
        ...populatedOrder.toObject(),
        _id: populatedOrder._id.toString(),
      },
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
