import { useEffect, useRef, useState } from "react";

interface User {
  message: string;
  owner: string;
}

export default function App() {
  const [chats, setChats] = useState<User[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setChats((prev) => [...prev, data]);
    };

    wsRef.current = ws;

    ws.onopen = () => {
      ws.send(
        JSON.stringify({
          type: "join",
          payload: {
            roomId: "124",
          },
        })
      );
    };
  }, []);

  return (
    <div className="h-screen flex justify-center items-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      
      <div className="flex flex-col justify-between h-[80vh] w-[50vh] bg-white rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Chat Area */}
        <div className="p-3 overflow-y-auto space-y-2">
          {chats?.map((data, index) => (
            <div
              key={index}
              className={`flex ${
                data.owner === "me" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-3 py-2 rounded-2xl text-sm max-w-[70%] transition-all duration-200
                  ${
                    data.owner === "me"
                      ? "bg-indigo-500 text-white hover:bg-indigo-600"
                      : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                  }`}
              >
                {data.message}
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="flex p-2 gap-2 border-t bg-gray-50">
          <input
            ref={inputRef}
            type="text"
            className="flex-1 px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Type a message..."
          />

          <button
            className="px-4 py-2 rounded-lg bg-indigo-500 text-white font-medium 
            hover:bg-indigo-600 active:scale-95 transition-all duration-150"
            onClick={() => {
              wsRef.current?.send(
                JSON.stringify({
                  type: "chat",
                  payload: {
                    message: inputRef.current?.value,
                    id: 36,
                  },
                })
              );

              if (inputRef.current) {
                inputRef.current.value = "";
              }
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}