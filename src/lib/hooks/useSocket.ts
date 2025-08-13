"use client";
import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { PresenterEvent } from "@/types/types";

export function useSocket(onEvent?: (evt: PresenterEvent) => void) {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // connect after hydration
    socketRef.current = io({ path: "/api/socket" });

    if (onEvent) {
      socketRef.current.on("event", (data: PresenterEvent) => onEvent(data));
    }

    return () => {
      socketRef.current?.disconnect();
    };
  }, [onEvent]);

  const emitEvent = (data: PresenterEvent) => {
    socketRef.current?.emit("event", data);
  };

  return { emitEvent };
}
