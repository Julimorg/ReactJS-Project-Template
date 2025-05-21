import styled from "styled-components";

interface CardProps {
  icon: string;
  title: string;
  description: string;
  buttonText: string;
  onClick?: () => void;
}

const Card = styled.div`
  background: #fff;
  padding: 1.2rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  flex: 1;
`;

const Icon = styled.div`
  font-size: 36px;
  margin-bottom: 1rem;
`;

const Title = styled.h3`
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const Description = styled.p`
  font-size: 0.9rem;
  color: #555;
  margin-bottom: 1rem;
`;

const TicketCard = ({ icon, title, description, buttonText, onClick }: CardProps) => {
  return (
    <Card>
      <Icon>{icon}</Icon>
      <Title>{title}</Title>
      <Description>{description}</Description>
      <button onClick={onClick}>{buttonText}</button>
    </Card>
  );
};

export default TicketCard;
