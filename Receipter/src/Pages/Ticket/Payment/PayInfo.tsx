import { useBookingStore } from '@/Store/BookingStore';
import { formatCurrency } from '@/Utils';
import cashimg from '@/Image/cash.jpg';
import momo from '@/Image/momo.png';
import { useState } from 'react';
import { useAuthStore } from '@/Store/auth';

const PayInfo: React.FC = () => {
  const { selectedItems, totalPrice, userInfo, bookingTime, clearBooking } = useBookingStore();

  const [selectedMethod, setSelectedMethod] = useState<'cash' | 'momo'>('cash');
  const staff = useAuthStore((state) => state.userName);
  const handlePayment = () => {
    // api payment

    clearBooking();
  };

  return (
    <div className="max-w-2xl p-6 mx-auto mt-6 bg-white shadow-md">
      <h2 className="mb-4 text-2xl font-bold">THÔNG TIN THANH TOÁN</h2>
      <div className="flex items-center justify-between mb-4 text-xl">
        <div>
          <p>
            <strong>Khách hàng:</strong> {userInfo.name}
          </p>
          <p>
            <strong>Sđt:</strong> {userInfo.phone}
          </p>
          <p>
            <strong>Email:</strong> {userInfo.email}
          </p>
        </div>
        <div>
          <p>
            <strong>Nhân viên:</strong> {staff}
          </p>
          <p>
            <strong>Thời gian đặt vé:</strong> {bookingTime}
          </p>
        </div>
      </div>

      <table className="w-full mb-6">
        <thead>
          <tr className="text-left border-b">
            <th className="py-2 ">STT</th>
            <th>Tên vé</th>
            <th>Khách</th>
            <th>Số lượng</th>
            <th>Giá</th>
          </tr>
        </thead>
        <tbody>
          {selectedItems.map((item, index) => (
            <tr key={`${item.title}-${item.type}`} className="border-b ">
              <td className="py-2">{index + 1}</td>
              <td>{item.title}</td>
              <td>{item.type}</td>
              <td>{item.quantity}</td>
              <td>{formatCurrency(item.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex items-center justify-between pt-4 text-xl font-semibold border-t">
        <span>Tổng cộng:</span>
        <span>{formatCurrency(totalPrice)}</span>
      </div>

      {/* Phương thức thanh toán */}
      <div className="mt-6 text-xl">
        <p className="mb-2">Phương thức thanh toán:</p>
        <div className="space-y-4">
          {/* Tiền mặt */}
          <label
            className={`flex items-center justify-between border rounded-lg px-4 py-3 cursor-pointer transition 
              ${
                selectedMethod === 'cash'
                  ? 'border-green-500 bg-green-50 shadow-md'
                  : 'border-gray-300 bg-white'
              }`}
            onClick={() => setSelectedMethod('cash')}
          >
            <div className="flex items-center gap-3">
              <span
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center 
                  ${
                    selectedMethod === 'cash'
                      ? 'border-green-500 bg-green-500'
                      : 'border-gray-400 bg-white'
                  }`}
              >
                {selectedMethod === 'cash' && <div className="w-2 h-2 bg-white rounded-full" />}
              </span>
              <span className="text-lg font-medium">Tiền mặt</span>
            </div>
            <img src={cashimg} alt="Tiền mặt" className="object-contain w-16 h-16 border rounded" />
          </label>

          {/* Momo */}
          <label
            className={`flex items-center justify-between border rounded-lg px-4 py-3 cursor-pointer transition 
              ${
                selectedMethod === 'momo'
                  ? 'border-green-500 bg-green-50 shadow-md'
                  : 'border-gray-300 bg-white'
              }`}
            onClick={() => setSelectedMethod('momo')}
          >
            <div className="flex items-center gap-3">
              <span
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center 
                  ${
                    selectedMethod === 'momo'
                      ? 'border-green-500 bg-green-500'
                      : 'border-gray-400 bg-white'
                  }`}
              >
                {selectedMethod === 'momo' && <div className="w-2 h-2 bg-white rounded-full" />}
              </span>
              <span className="text-lg font-medium">MoMo</span>
            </div>
            <img src={momo} alt="MoMo" className="object-contain w-16 h-16 border rounded" />
          </label>
        </div>
      </div>

      <button
        onClick={handlePayment}
        className="w-full py-3 mt-6 text-xl font-bold text-white bg-green-600 rounded hover:bg-green-700"
      >
        Tiến hành thanh toán
      </button>
    </div>
  );
};

export default PayInfo;
