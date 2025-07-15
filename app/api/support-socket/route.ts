import { NextApiRequest } from "next";
import { Server as IOServer } from "socket.io";
import { Server as HTTPServer } from "http";
import type { NextApiResponse } from "next";

// This disables the default body parser for this route
export const config = {
  api: {
    bodyParser: false,
  },
};

let io: IOServer | null = null;

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Type guard for socket and server
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const anyRes = res as any;
  if (anyRes.socket && anyRes.socket.server) {
    if (!anyRes.socket.server.io) {
      io = new IOServer(anyRes.socket.server as HTTPServer, {
        path: "/api/support-socket",
        addTrailingSlash: false,
        cors: {
          origin: "*",
          methods: ["GET", "POST"],
        },
      });
      anyRes.socket.server.io = io;

      io.on("connection", (socket) => {
        // Join room by sellerId or admin
        socket.on("join", ({ userId, role }) => {
          if (role === "seller") {
            socket.join(`seller-${userId}`);
          } else if (role === "admin") {
            socket.join("admin");
          }
        });

        // Handle sending message
        socket.on("support-message", (msg) => {
          // msg: { senderId, senderRole, receiverId, message }
          if (msg.senderRole === "seller") {
            // Send to admin
            io?.to("admin").emit("support-message", msg);
          } else if (msg.senderRole === "admin") {
            // Send to specific seller
            io?.to(`seller-${msg.receiverId}`).emit("support-message", msg);
          }
        });
      });
    }
    res.end();
  } else {
    res.status(500).end("Socket server not available");
  }
}
