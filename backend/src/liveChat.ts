import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 }, () => {
  console.log("server running on port 8080");
});

interface User {
  socket: WebSocket;
  room: string;
  id: Number;
}

let allSocket: User[] = [];

wss.on("connection", (socket) => {
  console.log("1 person connected");
  socket.on("message", (message: string) => {
    const parsedMessage = JSON.parse(message);
    if (parsedMessage.type === "join") {
      allSocket.push({
        socket,
        room: parsedMessage.payload.roomId,
        id: parsedMessage.payload.id,
      });
      console.log("joining complete");
    }

    if (parsedMessage.type === "chat") {
      const user = allSocket.find((x) => x.socket === socket);
      allSocket.forEach((x) => {
        if (x.room === user?.room) {
          if (x.id === parsedMessage.payload.id) {
            x.socket.send(JSON.stringify({
              message: parsedMessage.payload.message,
              owner: "me",
            }));
          } else {
            x.socket.send(JSON.stringify({
              message: parsedMessage.payload.message,
              owner: "other",
            }));
          }
        }
      });
    }
  });
});
