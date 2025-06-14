import { useEffect } from "react";
import * as signalR from "@microsoft/signalr";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const useSignalRPaymentListener = (cartId?: string | null) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!cartId) return;

    const connection = new signalR.HubConnectionBuilder()
      .withUrl("https://zen-api.stlsolution.com/paymentIpnHub") 
      .withAutomaticReconnect()
      .build();

      connection.start()
      .then(() => {
        console.log("Kết nối SignalR thành công");
        // Join vào group theo cartId
        connection.invoke("JoinGroup", cartId)
          .then(() => console.log(`Joined group ${cartId}`))
          .catch(err => console.error("Lỗi khi join group:", err));
      })
      .catch((err) => console.error("Lỗi kết nối SignalR:", err));

    connection.start()
      .then(() => console.log("Kết nối SignalR thành công"))
      .catch((err) => console.error("Lỗi kết nối SignalR:", err));

    connection.on("PaymentSuccess", (data) => {
      if (data.orderId === cartId) {
        toast.success(`Đơn hàng ${cartId} đã thanh toán thành công!`);
        navigate("/ticket"); 
      }
    });

    connection.on("PaymentFailed", (data) => {
      if (data.orderId === cartId) {
        toast.error(`Thanh toán thất bại cho đơn hàng ${cartId}`);
      }
    });

    connection.on("PaymentCancelled", (data) => {
      if (data.orderId === cartId) {
        toast.warn(`Đơn hàng ${cartId} đã bị huỷ.`);
      }
    });

    return () => {
      connection.stop();
    };
  }, [cartId]);
};
