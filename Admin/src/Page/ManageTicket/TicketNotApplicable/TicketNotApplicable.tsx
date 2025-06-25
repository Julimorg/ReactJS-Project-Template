import Header from '@/Components/Header/Header';
import ServiceNotApplicable from './Components/TicketTable';

const TicketNotApplicable = () => {
  return (
    <div className="p-6">
      <Header />
      <div className="flex items-center justify-center w-full h-16">
        <h1 className="text-2xl font-bold text-center text-gray-800">Vé chưa áp dụng</h1>
      </div>
      <ServiceNotApplicable />
    </div>
  );
};

export default TicketNotApplicable;
