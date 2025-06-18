import React from 'react';
import TicketTable from './Components/TicketTable';
import Header from '@/Components/Header/Header';

const TicketNotApplicable = () => {
  return (
    <div className="p-6">
      <Header />
        <div className="flex justify-center items-center w-full h-16">
        <h1 className="text-2xl font-bold text-gray-800 text-center">
           Vé chưa áp dụng
        </h1>
        </div>   
      <TicketTable />
    </div>
  );
};

export default TicketNotApplicable;
