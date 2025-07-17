import { NextApiRequest, NextApiResponse } from "next";
import { Server as SocketIOServer } from "socket.io";
import { Server as NetServer } from "http";
import dbConnect from "@/lib/mongodb";
import SupportMessage from "@/models/SupportMessage";

export type NextApiResponseServerIO = NextApiResponse & {
  socket: {
    server: NetServer & {
      io: SocketIOServer;
    };
  };
};

export const config = {
  api: {
    bodyParser: false,
  },
};

const SocketHandler = (req: NextApiRequest, res: NextApiResponseServerIO) => {
  console.log("Socket API route called", { method: req.method, url: req.url });

  // Initialize socket server if not already done
  if (!res.socket.server.io) {
    console.log("Setting up socket server");
    const io = new SocketIOServer(res.socket.server, {
      path: "/api/support-socket",
      cors: {
        origin: "*",
        methods: ["GET", "POST"],
      },
    });

    res.socket.server.io = io;

    io.on("connection", (socket) => {
      console.log("Client connected:", socket.id);

      socket.on("join", ({ userId, role }) => {
        console.log("Client joining:", { userId, role });
        if (role === "seller") {
          socket.join(`seller-${userId}`);
          console.log(`Seller ${userId} joined room: seller-${userId}`);
        } else if (role === "admin") {
          socket.join("admin");
          console.log("Admin joined admin room");
        }
      });

      socket.on("support-message", async (msg) => {
        console.log("Received support message:", msg);
        if (!msg.senderId) {
          console.error("Received support-message with empty senderId", msg);
          return;
        }
        try {
          await dbConnect();
          await SupportMessage.create({
            senderId: msg.senderId,
            senderRole: msg.senderRole,
            receiverId: msg.receiverId,
            message: msg.message,
            createdAt: msg.createdAt || new Date(),
          });
          console.log("Message saved to database");
        } catch (err) {
          console.error("Failed to save support message:", err);
        }

        if (msg.senderRole === "seller") {
          // Send to admin room, but exclude the sender
          socket.to("admin").emit("support-message", msg);
          console.log("Message sent to admin room");
        } else if (msg.senderRole === "admin") {
          // Send to seller room, but exclude the sender
          socket.to(`seller-${msg.receiverId}`).emit("support-message", msg);
          console.log(`Message sent to seller room: seller-${msg.receiverId}`);
        }
      });

      socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
      });
    });

    console.log("Socket server is set up");
  } else {
    console.log("Socket server already running");
  }

  // Handle GET requests
  if (req.method === "GET") {
    res.status(200).json({ message: "Socket server is running" });
    return;
  }

  // Handle other requests
  res.end();
};

export default SocketHandler;
