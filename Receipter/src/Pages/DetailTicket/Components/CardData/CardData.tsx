import React from 'react';
import styled from 'styled-components';
interface CardProps {
  username: string;
  phone: string;
  email: string;
  date: string;
  checkout: string;
  crashier: string;
}
const CardData: React.FC<CardProps> = ({ username, phone, email, date, checkout, crashier }) => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="data-detail">
          <p>{username}</p>
          <p>{phone}</p>
          <p>{email}</p>
          <p>{date}</p>
          <p>{checkout}</p>
          <p>{crashier}</p>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .card {
    width: 30rem;
    height: 30rem;
    border-radius: 30px;
    background: #d9d9d9;
    box-shadow: rgba(0, 0, 0, 0.25) 10px 20px 30px -2px;
  }
  .data-detail{
    // border: 1px solid #333;
    padding: 20px;
    height: 30rem;
  }
    
  p{
    font-size:20px;
    font-weight: bold;
    margin: 2rem;
  }
`;

export default CardData;
