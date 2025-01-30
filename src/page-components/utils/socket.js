import { io } from "socket.io-client";

const { REACT_APP_API_KEY } = process.env;

let socket = null;

export const initializeSocket = (token) => {
  if (!socket) {
    socket = io(REACT_APP_API_KEY, {
      // transports: ["websocket"],
      extraHeaders: {
        "ngrok-skip-browser-warning": "hgs",
        Authorization: token,
      },
    });
    socket.connect();
    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected");
    });
  }
  return socket;
};

export const getSocket = () => socket;
