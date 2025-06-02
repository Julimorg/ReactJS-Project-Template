import React from 'react';

interface QRCodeProps {
  src: string;
  mode?: 'inline' | 'modal';
  onClose?: () => void;
}

const QRCode: React.FC<QRCodeProps> = ({ src, mode = 'inline', onClose }) => {
  if (mode === 'modal') {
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
  }

  return (
    <div className="flex flex-col items-center mt-4">
      <p className="mb-2 text-lg font-semibold">Mã QR vé</p>
      <img src={src} alt="QR code" className="w-48 h-48 border border-gray-300" />
    </div>
  );
};

export default QRCode;
