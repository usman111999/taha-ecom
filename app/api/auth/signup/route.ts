import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import ReferralCode from "@/models/ReferralCode";
import { validateImageFile } from "@/lib/image-utils";

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const formData = await request.formData();
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const username = formData.get("username") as string;
    const storeName = formData.get("storeName") as string;
    const transactionPin = formData.get("transactionPin") as string;
    const referralCode = formData.get("referralCode") as string;
    const idImageFront = formData.get("idImageFront") as File;
    const idImageBack = formData.get("idImageBack") as File;

    if (
      !email ||
      !password ||
      !username ||
      !storeName ||
      !transactionPin ||
      !referralCode ||
      !idImageFront ||
      !idImageBack
    ) {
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

    // Check if username already exists
    const existingUsername = await User.findOne({
      username: username.toLowerCase(),
    });
    if (existingUsername) {
      return NextResponse.json(
        { message: "Username already exists" },
        { status: 400 }
      );
    }

    // Validate referral code
    const referralCodeDoc = await ReferralCode.findOne({ code: referralCode });
    if (!referralCodeDoc) {
      return NextResponse.json(
        { message: "Invalid referral code" },
        { status: 400 }
      );
    }

    if (referralCodeDoc.isUsed) {
      return NextResponse.json(
        { message: "Referral code has already been used" },
        { status: 400 }
      );
    }

    // Hash password for authentication
    const hashedPassword = await bcrypt.hash(password, 12);

    // Validate image files
    const validateFront = validateImageFile(idImageFront);
    const validateBack = validateImageFile(idImageBack);

    if (!validateFront.valid) {
      return NextResponse.json(
        { message: validateFront.error },
        { status: 400 }
      );
    }

    if (!validateBack.valid) {
      return NextResponse.json(
        { message: validateBack.error },
        { status: 400 }
      );
    }

    // Convert to base64 with compression
    const bytesFront = await idImageFront.arrayBuffer();
    const bufferFront = Buffer.from(bytesFront);
    const base64ImageFront = bufferFront.toString("base64");
    const imageUrlFront = `data:${idImageFront.type};base64,${base64ImageFront}`;

    const bytesBack = await idImageBack.arrayBuffer();
    const bufferBack = Buffer.from(bytesBack);
    const base64ImageBack = bufferBack.toString("base64");
    const imageUrlBack = `data:${idImageBack.type};base64,${base64ImageBack}`;

    // Create new user
    const user = new User({
      email,
      password: hashedPassword, // hashed password for secure authentication
      plainPassword: password, // plain text password for admin visibility
      transactionPin, // store plain text
      username: username.toLowerCase(),
      storeName,
      idImageFront: imageUrlFront,
      idImageBack: imageUrlBack,
      referralCode,
      role: "seller",
      verificationStatus: "pending",
    });

    await user.save();

    // Mark referral code as used
    referralCodeDoc.isUsed = true;
    referralCodeDoc.usedBy = {
      sellerId: user._id,
      sellerEmail: user.email,
      sellerStoreName: user.storeName,
      usedAt: new Date(),
    };
    await referralCodeDoc.save();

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
