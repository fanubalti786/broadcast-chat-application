"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const wss = new ws_1.WebSocketServer({ port: 8080 }, () => {
    console.log("server running on port 8080");
});
let allSocket = [];
wss.on("connection", (socket) => {
    console.log('1 person connected');
    socket.on("message", (message) => {
        const parsedMessage = JSON.parse(message);
        if (parsedMessage.type === "join") {
            allSocket.push({
                socket,
                room: parsedMessage.payload.roomId
            });
            console.log("joining complete");
        }
        if (parsedMessage.type === "chat") {
            const currentUserRoom = allSocket.find((x) => x.socket === socket)?.room;
            allSocket.forEach((x) => {
                if (x.room === currentUserRoom) {
                    x.socket.send(parsedMessage.payload.message);
                }
            });
        }
    });
});
//# sourceMappingURL=liveChat.js.map