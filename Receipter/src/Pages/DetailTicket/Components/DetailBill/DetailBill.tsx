import React from 'react';
import styled from 'styled-components';
interface CardProps {
  billId: string;
  ticketEle: string;
  ticketType: string;
  ticketQuantity: string;
  ticketPrice: string;
  billPrice: number;
  billDiscount: number;
  billDiscountPercent: number;
  billSold: number;
}
const DetailBill: React.FC<CardProps> = ({
  billId,
  ticketEle,
  ticketType,
  ticketPrice,
  ticketQuantity,
  billDiscount,
  billDiscountPercent,
  billPrice,
  billSold,
}) => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="data-detail">
          <div className="bill-title">
            <p>Thông tin thanh toán</p>
            <p>{billId}</p>
          </div>
          <div className="bill-content">
            <p>{ticketEle}</p>
            <p>{ticketType}</p>
            <p>{ticketQuantity}</p>
            <p>{ticketPrice}</p>
          </div>
          
          <div className="bill-summary">
            <p className="first">Tổng {billPrice}</p>
            <p className="second">
              Phụ Thu {billDiscountPercent} {billDiscount}
            </p>
            <p className="third">Thành Tiền {billSold}</p>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .card {
    border: 3px solid #d9d9d9;
    width: 50rem;
    height: auto;
  }
  .data-detail {
    padding: 20px;
    height: 30rem;
  }
  .bill-title {
    width: 100%;
    border-bottom: 1px solid #d9d9d9;
  }
  .bill-title p {
    font-size: 28px;
    font-weight: bold;
    text-align: center;
    margin-bottom: 5px;
  }
  .bill-content {
    margin-top: 10px;
    display: flex;
    width:100%;

    justify-content: space-between;
  }
  .bill-content p {
    font-size: 17px;
    font-weight: bold;
  }
`;

export default DetailBill;
