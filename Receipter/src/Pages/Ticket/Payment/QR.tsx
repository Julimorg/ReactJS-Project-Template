import React from 'react';

interface QRCodeDisplayProps {
  src: string;
  onClose: () => void;
}

const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ src, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="p-6 text-center bg-white rounded-lg shadow-lg">
        <p className="mb-4 text-xl font-semibold">QR Vé</p>
        <img src={src} alt="Mã QR thanh toán" className="w-64 h-64 mx-auto border" />
        <button
          onClick={onClose}
          className="px-6 py-2 mt-6 text-white bg-red-500 rounded hover:bg-red-600"
        >
          Đóng mã QR
        </button>
      </div>
    </div>
  );
};

export default QRCodeDisplay;
