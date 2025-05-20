const ShiftGuide = () => (
  <div>
    <div>
      <h2 className="text-xl font-bold mb-2">Ca làm việc</h2>
    <p>Hệ thống quản lý ca làm việc giúp theo dõi thời gian làm việc của nhân viên, hiệu suất bán hàng và tạo báo cáo chi tiết cho từng ca</p>
    </div>
    <div className="container mx-auto p-4">
  <h2 className="text-xl font-bold mb-6">Quy trình kết thúc ca làm việc</h2>

    <div className="container mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border border-gray-300 rounded-lg p-6 shadow-md flex flex-col items-start">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-lg font-bold text-green-700">1</span>
            </div>
            <h3 className="text-xl font-semibold">Xem tổng kết</h3>
          </div>
          <p className="text-gray-700">
            Kiểm tra tổng số vé đã bán, doanh thu, phương thức thanh toán và các thống kê quan trọng khác. Đảm bảo số liệu chính xác.
          </p>
        </div>

        <div className="border border-gray-300 rounded-lg p-6 shadow-md flex flex-col items-start">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-lg font-bold text-green-700">2</span>
            </div>
            <h3 className="text-xl font-semibold">Đối soát tiền</h3>
          </div>
          <p className="text-gray-700">
            Kiểm đếm tiền mặt thu được và đối chiếu với số liệu trên hệ thống. Ghi nhận các khoản chênh lệch (nếu có) vào báo cáo.
          </p>
        </div>
        
        <div className="border border-gray-300 rounded-lg p-6 shadow-md flex flex-col items-start">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-lg font-bold text-green-700">3</span>
            </div>
            <h3 className="text-xl font-semibold">Xác nhận kết thúc</h3>
          </div>
          <p className="text-gray-700">
            Nhấn "Xác nhận & Kết thúc ca" để hoàn tất quy trình. Các báo cáo sẽ được lưu trữ và có thể xem lại trong phần lịch sử ca làm việc.
          </p>
        </div>
      </div>
    </div>
    </div>
  </div>
  
);

export default ShiftGuide;
