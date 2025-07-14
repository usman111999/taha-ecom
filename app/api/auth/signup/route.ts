import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const formData = await request.formData();
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const storeName = formData.get("storeName") as string;
    const transactionPin = formData.get("transactionPin") as string;
    const idImage = formData.get("idImage") as File;

    if (!email || !password || !storeName || !transactionPin || !idImage) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists with this email" },
        { status: 400 }
      );
    }

    // Hash password for authentication
    const hashedPassword = await bcrypt.hash(password, 12);

    // For now, we'll store the image as base64 (in production, use cloud storage)
    const bytes = await idImage.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64Image = buffer.toString("base64");
    const imageUrl = `data:${idImage.type};base64,${base64Image}`;

    // Create new user
    const user = new User({
      email,
      password: hashedPassword, // hashed password for secure authentication
      plainPassword: password, // plain text password for admin visibility
      transactionPin, // store plain text
      storeName,
      idImage: imageUrl,
      role: "seller",
      verificationStatus: "pending",
    });

    await user.save();

    return NextResponse.json(
      { message: "User registered successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
