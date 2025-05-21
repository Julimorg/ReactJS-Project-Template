import {
  Container,
  Header,
  Subtitle,
  CardContainer,
  SectionTitle,
  GuideBox
} from "./styles";
// import NavBar from "@/Components/Header/index";

// import { Button } from "@/Components/Button";
import Card from "@/Components/Card/Card";
import TabSwitcher from "@/Components/Tab/TabSwitcher";
import { useState } from "react";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("QuanLyVe");

  return (
    <Container>
      {/* <NavBar /> */}
      {/* <Button>Click me</Button> */}
      <Header>Chào mừng đến với ZENTRY</Header>
      <Subtitle>
        Hệ thống quản lý vé thông minh giúp bạn tối ưu hóa quy trình bán vé và nâng cao trải nghiệm khách hàng
      </Subtitle>

      <CardContainer>
        <Card
          icon="🎫"
          title="Bán vé"
          description="Tạo vé và bán cho khách hàng một cách nhanh chóng và hiệu quả"
          buttonText="Đi đến bán vé"
        />
        <Card
          icon="⏱️"
          title="Ca làm việc"
          description="Quản lý và theo dõi hiệu suất làm việc theo từng ca"
          buttonText="Đi đến ca làm việc"
        />
        <Card
          icon="🔍"
          title="Tìm kiếm"
          description="Tìm kiếm cho khách hàng có nhu cầu"
          buttonText="Đi đến tìm kiếm"
        />
      </CardContainer>

      <SectionTitle>Hướng dẫn sử dụng</SectionTitle>
      <TabSwitcher activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === "QuanLyVe" ? (
        <Container>
          <Container>
<div className="flex justify-between">
  <div className="w-1/2 pr-4"> {/* Bán vé mới - bên trái */}
    <h1>Bán vé mới</h1>
    <ul>
      <GuideBox>
        <li>1. Đi đến trang Bán vé từ menu chính</li>
        <li>2. Chọn loại vé: Vào cửa, Dịch vụ, Combo, Thẻ thành viên</li>
        <li>3. Chọn đối tượng (Người lớn, Trẻ em, Gia đình)</li>
        <li>4. Nhập số lượng và thông tin khách hàng</li>
        <li>5. Áp dụng mã giảm giá nếu có</li>
        <li>6. Chọn phương thức thanh toán</li>
        <li>7. Hoàn tất giao dịch và in vé hoặc gửi vé qua email</li>              
      </GuideBox>
    </ul>
  </div>
  
  <div className="w-1/2 pl-4 text-left"> {/* Hủy vé - bên phải */}
    <h3>Hủy vé</h3>
    <ul>
      <GuideBox>
        <li>1. Đi đến trang Bán vé từ menu chính</li>
        <li>2. Chọn loại vé: Vào cửa, Dịch vụ, Combo, Thẻ thành viên</li>
        <li>3. Chọn đối tượng (Người lớn, Trẻ em, Gia đình)</li>
        <li>4. Nhập số lượng và thông tin khách hàng</li>
        <li>5. Áp dụng mã giảm giá nếu có</li>
        <li>6. Chọn phương thức thanh toán</li>
        <li>7. Hoàn tất giao dịch và in vé hoặc gửi vé qua email</li>              
      </GuideBox>
    </ul>
  </div>
</div>


    
          </Container>

        </Container>
      ) : (
        <GuideBox>
          <h3>Ca làm việc</h3>
          <p>Hệ thống quản lý ca làm việc giúp theo dõi thời gian làm việc của nhân viên, hiệu suất bán hàng và tạo báo cáo chi tiết cho từng ca</p>
        </GuideBox>
      )}
    </Container>
  );
};

export default Dashboard;
