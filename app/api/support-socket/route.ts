import { NextRequest, NextResponse } from "next/server";
import { Server as SocketIOServer } from "socket.io";
import { Server as NetServer } from "http";
import dbConnect from "@/lib/mongodb";
import SupportMessage from "@/models/SupportMessage";

export type NextApiResponseServerIO = NextResponse & {
  socket: {
    server: NetServer & {
      io: SocketIOServer;
    };
  };
};

export async function GET(request: NextRequest) {
  console.log("Socket API route called - GET");

  // For GET requests, just return a status message
  return NextResponse.json({ message: "Socket server is running" });
}

export async function POST(request: NextRequest) {
  console.log("Socket API route called - POST");

  // For POST requests, handle socket initialization
  // Note: Socket.IO setup is typically done in a separate handler
  // This is just a placeholder for the API route structure

  return NextResponse.json({ message: "Socket server endpoint" });
}
