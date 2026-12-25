import { io } from "socket.io-client";

let socket;

export function connectSocket() {
  if (!socket) {
    socket = io(
      import.meta.env.VITE_SOCKET_URL || "http://localhost:5000",
      { autoConnect: false }
    );
  }

  if (!socket.connected) socket.connect();
  return socket;
}

export function disconnectSocket() {
  if (socket?.connected) socket.disconnect();
}