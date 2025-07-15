import { Server } from "socket.io";
import dbConnect from "@/lib/mongodb";
import SupportMessage from "@/models/SupportMessage";

export default function handler(req, res) {
  if (!res.socket.server.io) {
    const io = new Server(res.socket.server, {
      path: "/api/support-socket",
      addTrailingSlash: false,
      cors: {
        origin: "*",
        methods: ["GET", "POST"],
      },
    });
    res.socket.server.io = io;

    io.on("connection", (socket) => {
      socket.on("join", ({ userId, role }) => {
        if (role === "seller") {
          socket.join(`seller-${userId}`);
        } else if (role === "admin") {
          socket.join("admin");
        }
      });

      socket.on("support-message", async (msg) => {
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
        } catch (err) {
          console.error("Failed to save support message:", err);
        }
        if (msg.senderRole === "seller") {
          io.to("admin").emit("support-message", msg);
        } else if (msg.senderRole === "admin") {
          io.to(`seller-${msg.receiverId}`).emit("support-message", msg);
        }
      });
    });
  }
  res.end();
}

export const config = {
  api: {
    bodyParser: false,
  },
}; 