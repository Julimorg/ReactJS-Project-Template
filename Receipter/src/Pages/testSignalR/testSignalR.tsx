import React, { useEffect, useState } from "react";
import * as signalR from "@microsoft/signalr";

export const TestSignalR: React.FC = () => {
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    const connection = new signalR.HubConnectionBuilder()
      .withUrl("https://zen-api.stlsolution.com/paymentIpnHub")
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    const orderId = "9b6a94d5-2719-4e3e-a85b-07e6d2e409ec"; // demo ID

    connection
      .start()
      .then(() => {
        console.log("✅ SignalR connected");

        // Gửi JoinGroup lên server
        connection.invoke("JoinGroup", orderId).catch(err => {
          console.error("❌ JoinGroup failed:", err);
        });

        // Lắng nghe sự kiện PaymentSuccess
        connection.on("PaymentSuccess", (orderId: string) => {
          alert(`✅ Thanh toán đơn hàng ${orderId} thành công!`);
          setMessages(prev => [...prev, `Đơn hàng ${orderId} đã thanh toán.`]);

          // Ngắt kết nối sau khi nhận thành công
          connection.stop().then(() => {
            console.log("🔌 Đã ngắt kết nối với SignalR Hub");
          });
        });

        // Có thể lắng nghe thêm sự kiện ReceiveMessage nếu cần
        connection.on("ReceiveMessage", (user: string, message: string) => {
          setMessages(prev => [...prev, `${user}: ${message}`]);
        });
      })
      .catch((err) => {
        console.error("❌ Connection failed: ", err);
      });

    // Cleanup: Ngắt khi component bị hủy
    return () => {
      connection.stop();
    };
  }, []);

  return (
    <div>
      <h2>📨 Messages from Server:</h2>
      <ul>
        {messages.map((msg, idx) => (
          <li key={idx}>{msg}</li>
        ))}
      </ul>
    </div>
  );
};
