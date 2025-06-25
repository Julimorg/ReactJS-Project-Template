import TicketTable from './Components/TableTicket';
import Header from '@/Components/Header/Header';

const DiscountedTickets = () => {
  return (
    <div className="p-6">
      <Header />
      <div className="flex items-center justify-center w-full h-16">
        <h1 className="text-2xl font-bold text-center text-gray-800">Quản lý vé đã giảm giá</h1>
      </div>

      <TicketTable />
    </div>
  );
};

export default DiscountedTickets;
