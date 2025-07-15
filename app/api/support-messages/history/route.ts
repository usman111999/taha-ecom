import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import SupportMessage from "@/models/SupportMessage";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const sellerId = searchParams.get("sellerId");
  if (!sellerId) {
    return NextResponse.json({ error: "Missing sellerId" }, { status: 400 });
  }
  try {
    await dbConnect();
    const messages = await SupportMessage.find({
      $or: [
        { senderId: sellerId, receiverId: "admin" },
        { senderId: "admin", receiverId: sellerId },
      ],
    }).sort({ createdAt: 1 });
    return NextResponse.json(messages);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch chat history" },
      { status: 500 }
    );
  }
}
