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
            id: "36",
          },
        }),
      );
    };
  }, []);

  return (
    <div
      className=" border h-screen flex justify-center
    items-center "
    >
      <div className=" flex flex-col justify-between border h-[80vh] w-[50vh]">
        <div className="">
          {chats?.map((data, index) => (
            <div
              key={index}
              className={`flex ${data.owner === "me" ? "justify-end" : "justify-start"}`}
            >
              <button className="m-2 px-1 border">{data.message}</button>
            </div>
          ))}
        </div>
        <div className="flex p-0.5">
          <input
            ref={inputRef}
            type="text"
            className="border rounded p-0.5 w-[80%]"
            placeholder="text"
          />
          <button
            className="border rounded w-[20%]"
            onClick={() => {
              wsRef.current?.send(
                JSON.stringify({
                  type: "chat",
                  payload: {
                    message: inputRef.current?.value,
                    id: 36,
                  },
                }),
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
