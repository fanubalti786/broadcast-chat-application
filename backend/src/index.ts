import {WebSocketServer,WebSocket} from "ws";

const wss = new WebSocketServer({port:8080});

let userCount = 0;
let allSockets: WebSocket[] = [];

wss.on("connection", (socket) => {
    allSockets.push(socket);
    
    socket.on("message", (message) => {
        allSockets.map((s) => {
            setTimeout(() => {
                s.send(message.toString())
            },1000);
            
        })
    //     for(let i=0; i<allSockets.length; i++){
    //     setTimeout(() => {
    //         const s = allSockets[i];
    //         s?.send(message.toString() + ": sent from the server");
    //     },1000)
    // }
        

    }) 
})