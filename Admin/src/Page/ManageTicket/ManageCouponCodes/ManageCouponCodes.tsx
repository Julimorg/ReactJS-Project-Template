import React from 'react';
import TableManageCouponCodes from './Components/TableManageCouponCodes';
import Header from '@/Components/Header/Header';

const ManageCouponCodes = () => {
  return (
    <div className="p-6">
        <Header />
        <div className="flex justify-center items-center w-full h-16">
        <h1 className="text-2xl font-bold text-gray-800 text-center">
           Quản lí vé
        </h1>
        </div>
      <TableManageCouponCodes />
    </div>
  );
};

export default ManageCouponCodes;
