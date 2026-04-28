"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const wss = new ws_1.WebSocketServer({ port: 8080 }, () => {
    console.log("server running on port 8080");
});
let allSocket = [];
wss.on("connection", (socket) => {
    console.log("1 person connected");
    socket.on("message", (message) => {
        let parsedMessage;
        try {
            parsedMessage = JSON.parse(message);
        }
        catch {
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
            if (!user)
                return;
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
//# sourceMappingURL=liveChat.js.map