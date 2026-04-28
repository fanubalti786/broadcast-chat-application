import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 }, () => {
  console.log("server running on port 8080");
});

interface User {
  socket: WebSocket;
  room: string
}

let allSocket: User[] = [];

wss.on("connection", (socket) => {
  console.log("1 person connected");

  socket.on("message", (message: string) => {
    let parsedMessage;
    try {
      parsedMessage = JSON.parse(message);
    } catch {
      return;
    }

    if (parsedMessage.type === "join") {
      allSocket = allSocket.filter((x) => x.socket !== socket);

      allSocket.push({
        socket,
        room: parsedMessage.payload.roomId
      });

      console.log("joining complete");
    }

    if (parsedMessage.type === "chat") {
      const user = allSocket.find((x) => x.socket === socket);
      if (!user) return;

      allSocket.forEach((x) => {
        if (x.room === user.room) {
          x.socket.send(JSON.stringify({
            message: parsedMessage.payload.message,
            owner: x.socket === socket ? "me" : "other",
          }));
        }
      });
    }
  });

  socket.on("close", () => {
    allSocket = allSocket.filter((x) => x.socket !== socket);
  });
});
