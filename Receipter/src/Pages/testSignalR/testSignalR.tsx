import React, { useEffect, useState } from "react";
import connection from "./signalR";


export  const TestSignalR: React.FC = () =>{
   const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    connection
      .start()
      .then(() => {
        console.log("SignalR connected");

        // Nhận message từ server
        connection.on("ReceiveMessage", (user: string, message: string) => {
          setMessages(prev => [...prev, `${user}: ${message}`]);
        });
      })
      .catch((err) => console.error("Connection failed: ", err));

    return () => {
      connection.stop();
    };
  }, []);

  return (
    <>
    <div>
      <h2>Messages from Server:</h2>
      <ul>
        {messages.map((msg, idx) => (
          <li key={idx}>{msg}</li>
        ))}
      </ul>
    </div>
    </>
  );
}