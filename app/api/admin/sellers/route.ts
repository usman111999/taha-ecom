import { NextResponse } from "next/server";
import { getServerSessionWithAuth, checkAdminAuth } from "@/lib/auth-utils";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function GET() {
  try {
    const session = await getServerSessionWithAuth();

    if (!checkAdminAuth(session)) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const sellers = await User.find({ role: "seller" }).select(
      "-idImageFront -idImageBack"
    );

    // Add caching headers
    const response = NextResponse.json(sellers);
    response.headers.set("Cache-Control", "public, max-age=300, s-maxage=300"); // 5 minutes cache

    return response;
  } catch (error) {
    console.error("Error fetching sellers:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
