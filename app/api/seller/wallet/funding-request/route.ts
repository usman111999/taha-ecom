import { NextRequest, NextResponse } from "next/server";
import { getServerSessionWithAuth, checkSellerAuth } from "@/lib/auth-utils";
import dbConnect from "@/lib/mongodb";
import WalletTransaction from "@/models/WalletTransaction";
import User from "@/models/User";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSessionWithAuth();

    if (!checkSellerAuth(session)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { amount } = await request.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    await dbConnect();

    // Get seller details
    const seller = await User.findById(session.user.id);
    if (!seller) {
      return NextResponse.json({ error: "Seller not found" }, { status: 404 });
    }

    // Create funding request transaction
    const fundingRequest = new WalletTransaction({
      sellerId: session.user.id,
      type: "topup", // Temporarily use topup type
      amount: amount,
      status: "pending",
      description: `Funding request for $${amount}`,
    });

    try {
      await fundingRequest.save();
    } catch (saveError) {
      console.error("Save error details:", saveError);
      throw saveError;
    }

    return NextResponse.json({
      message: "Funding request submitted successfully",
      request: fundingRequest,
    });
  } catch (error) {
    console.error("Error creating funding request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const session = await getServerSessionWithAuth();

    if (!checkSellerAuth(session)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const fundingRequests = await WalletTransaction.find({
      sellerId: session.user.id,
      type: "funding_request",
    }).sort({ createdAt: -1 });

    return NextResponse.json(fundingRequests);
  } catch (error) {
    console.error("Error fetching funding requests:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
