import React, { useEffect, useState } from "react";

const QRCodeDisplay: React.FC = () => {
  const [qrCodeSrc, setQrCodeSrc] = useState<string>("");

  useEffect(() => {
    const fetchQRCode = async () => {
      try {
        const response = await useOrderSuccess();
        const base64Image = await response.text(); 
        setQrCodeSrc(base64Image);
      } catch (error) {
        console.error("Lỗi khi lấy QR Code:", error);
      }
    };

    fetchQRCode();
  }, []);

  return (
    <div>
      <h2>Mã QR của bạn:</h2>
      {qrCodeSrc ? (
        <img src={qrCodeSrc} alt="QR Code" style={{ width: 200, height: 200 }} />
      ) : (
        <p>Đang tạo mã QR...</p>
      )}
    </div>
  );
};

export default QRCodeDisplay;
