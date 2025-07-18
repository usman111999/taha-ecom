import mongoose from "mongoose";

export interface IUser extends mongoose.Document {
  email: string;
  password: string; // hashed password for authentication
  plainPassword?: string; // plain text password for admin visibility
  transactionPin?: string; // plain text, required for sellers
  role: "admin" | "seller";
  storeName?: string;
  idImageFront?: string;
  idImageBack?: string;
  verificationStatus: "pending" | "verified" | "rejected";
  rejectionReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    plainPassword: {
      type: String,
      required: function () {
        return this.role === "seller";
      },
    },
    transactionPin: {
      type: String,
      required: function () {
        return this.role === "seller";
      },
    },
    role: {
      type: String,
      enum: ["admin", "seller"],
      required: true,
    },
    storeName: {
      type: String,
      required: function () {
        return this.role === "seller";
      },
    },
    idImageFront: {
      type: String,
      required: function () {
        return this.role === "seller";
      },
    },
    idImageBack: {
      type: String,
      required: function () {
        return this.role === "seller";
      },
    },
    verificationStatus: {
      type: String,
      enum: ["pending", "verified", "rejected"],
      default: "pending",
    },
    rejectionReason: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.User ||
  mongoose.model<IUser>("User", userSchema);
