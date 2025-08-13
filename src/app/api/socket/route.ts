/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest } from "next/server";
import { Server as SocketIOServer } from "socket.io";
import { Server as HTTPServer } from "http";

let io: SocketIOServer | undefined;

export const GET = async (req: NextRequest) => {
  if (!(global as any).io) {
    const server: HTTPServer = (req as any).socket?.server;
    io = new SocketIOServer(server, {
      path: "/api/socket",
    });

    io.on("connection", (socket) => {
      console.log("Client connected:", socket.id);

      socket.on("event", (data) => {
        socket.broadcast.emit("event", data);
      });

      socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
      });
    });

    (global as any).io = io;
  }
  return new Response("Socket server running");
};
