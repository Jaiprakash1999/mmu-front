// import { io } from "socket.io-client";

// const { REACT_APP_API_KEY } = process.env;
// let socket = null;

// export const initializeSocket = (token) => {
//   if (!socket) {
//     socket = io(REACT_APP_API_KEY, {
//       reconnection: true, // Ensures automatic reconnection
//       reconnectionAttempts: 10, // Try to reconnect 10 times
//       reconnectionDelay: 5000, // Delay between reconnect attempts
//       extraHeaders: {
//         "ngrok-skip-browser-warning": "hgs",
//         Authorization: token,
//       },
//     });

//     socket.on("connect", () => {
//       console.log("Socket connected:", socket.id);
//     });

//     socket.on("disconnect", () => {
//       console.log("Socket disconnected. Attempting to reconnect...");
//     });

//     socket.on("connect_error", (err) => {
//       console.error("Socket connection error:", err);
//     });
//   }
//   return socket;
// };

// export const getSocket = () => socket;

import { io } from "socket.io-client";

const { REACT_APP_API_KEY, REACT_APP_API_HOSPITAL_KEY } = process.env;

let socket = null;
let locationSocket = null;
let notificationSocket = null;

export const initializeSocket = (token) => {
  if (!locationSocket) {
    locationSocket = io(REACT_APP_API_KEY, {
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 5000,
      extraHeaders: {
        "ngrok-skip-browser-warning": "hgs",
        Authorization: token,
      },
    });

    locationSocket.on("connect", () => {
      console.log("Location Socket connected:", locationSocket.id);
    });

    locationSocket.on("disconnect", () => {
      console.log("Location Socket disconnected.");
    });

    locationSocket.on("connect_error", (err) => {
      console.error("Location Socket error:", err);
    });
  }

  if (!notificationSocket) {
    notificationSocket = io(REACT_APP_API_HOSPITAL_KEY, {
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 5000,
      extraHeaders: {
        "ngrok-skip-browser-warning": "hgs",
        Authorization: token,
      },
    });

    notificationSocket.on("connect", () => {
      console.log("Notification Socket connected:", notificationSocket.id);
    });

    notificationSocket.on("disconnect", () => {
      console.log("Notification Socket disconnected.");
    });

    notificationSocket.on("connect_error", (err) => {
      console.error("Notification Socket error:", err);
    });
  }

  // Attach both sockets to a single proxy object
  if (!socket) {
    socket = {
      on: (event, callback) => {
        if (event === "location") {
          locationSocket?.on(event, callback);
        } else if (event === "notification") {
          notificationSocket?.on(event, callback);
        }
      },
      off: (event) => {
        if (event === "location") {
          locationSocket?.off(event);
        } else if (event === "notification") {
          notificationSocket?.off(event);
        }
      },
      emit: (event, data) => {
        if (event === "location") {
          locationSocket?.emit(event, data);
        } else if (event === "notification") {
          notificationSocket?.emit(event, data);
        }
      },
      id: {
        location: locationSocket?.id,
        notification: notificationSocket?.id,
      },
    };
  }

  return socket;
};

export const getSocket = () => socket;
