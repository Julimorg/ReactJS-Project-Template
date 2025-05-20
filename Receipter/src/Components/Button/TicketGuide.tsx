const TicketGuide = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-xl font-bold mb-2">Quản lý vé</h2>
      <p>
       Hệ thống ZENTRY hỗ trợ nhiều loại vé khác nhau, từ vé vào cửa đơn giản đến vé combo và vé thành viên. 
       Dưới đây là hướng dẫn chi tiết về cách sử dụng tính năng quản lý vé.
      </p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h3 className="font-semibold mb-1">Bán vé mới</h3>
        <ol className="list-decimal list-inside space-y-1">
          <li>Đi đến trang Bán vé từ menu chính</li>
          <li>Chọn loại vé (Vào cửa, Dịch vụ, Combo, Thẻ thành viên)</li>
          <li>Chọn đối tượng (Người lớn, Trẻ em, Gia đình)</li>
          <li>Nhập số lượng và thông tin khách hàng</li>
          <li>Áp dụng mã giảm giá nếu có</li>
          <li>Chọn phương thức thanh toán (Tiền mặt, MoMo, Thẻ)</li>
          <li>Hoàn tất giao dịch và in vé hoặc gửi vé qua email</li>
        </ol>
      </div>
      <div>
        <h3 className="font-semibold mb-1">Hủy vé</h3>
        <ol className="list-decimal list-inside space-y-1">
          <li>Đi đến trang Đổi/Hủy vé từ menu chính</li>
          <li>Quét mã QR hoặc nhập mã vé cần đổi/hủy</li>
          <li>Xem thông tin chi tiết của vé</li>
          <li>Chọn hành động (Đổi vé hoặc Hủy vé)</li>
          <li>Nếu đổi vé, chọn loại vé mới và thực hiện các bước tương tự bán vé</li>
          <li>Nếu hủy vé, xác nhận hành động và hoàn tất</li>
          <li>Hoàn tất quy trình và cập nhật trạng thái vé</li>

        </ol>
      </div>
    </div>

<div className="container mx-auto p-4">
  <h2 className="text-xl font-bold mb-6">Các loại vé được hỗ trợ</h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div className="border border-gray-300 rounded-lg p-6 shadow-md">
      <h3 className="text-xl font-semibold mb-2">Vé vào cửa</h3>
      <p className="text-gray-700">
       Vé cơ bản cho phép khách hàng vào khu vực. Có các loại: tiêu chuẩn, VIP, và ưu tiên. Giá vé có thể thay đổi vào cuối tuần và ngày lễ.
      </p>
    </div>

    <div className="border border-gray-300 rounded-lg p-6 shadow-md">
      <h3 className="text-xl font-semibold mb-2">Vé dịch vụ</h3>
      <p className="text-gray-700">
        Dành cho các dịch vụ đơn lẻ như công viên nước, khu trò chơi mạo hiểm, khu trò chơi trẻ em. Tùy chọn theo khung giờ và khu vực.
      </p>
    </div>

    <div className="border border-gray-300 rounded-lg p-6 shadow-md">
      <h3 className="text-xl font-semibold mb-2">Vé combo</h3>
      <p className="text-gray-700">
        Kết hợp nhiều dịch vụ với giá ưu đãi. Bao gồm các gói như: Gia đình, Mạo hiểm, Trọn gói, hay Ngày vui trọn vẹn.
      </p>
    </div>

    <div className="border border-gray-300 rounded-lg p-6 shadow-md">
      <h3 className="text-xl font-semibold mb-2">Thẻ thành viên</h3>
      <p className="text-gray-700">
        Thẻ hàng tháng hoặc hàng năm cho khách hàng thường xuyên. Cung cấp lợi ích đặc biệt và giảm giá cho người dùng thẻ.
      </p>
    </div>
  </div>
</div>
    </div>

);

export default TicketGuide;
