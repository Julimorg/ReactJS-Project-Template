import Navbar from '@/Components/Header';
import ProductCard from '@/Components/ProductCard';
import React, { useState } from 'react';
// import cvnImage from '@/Image/cvn.webp';
import ButtonText from '@/Components/ButtonText';
import { Icons } from '@/Components/Icons';

const Ticket: React.FC = () => {
  const [selectedType, setSelectedType] = useState<'Người lớn' | 'Trẻ em'>('Người lớn');
  return (
    <>
      <Navbar />
      <div className="flex items-center gap-4 p-3 mb-4">
        <p className="font-medium">Chọn Loại Vé :</p>
        <ButtonText
          label="Người lớn"
          selected={selectedType == 'Người lớn'}
          onClick={() => setSelectedType('Người lớn')}
        />
        <ButtonText
          label="Trẻ em"
          selected={selectedType == 'Trẻ em'}
          onClick={() => setSelectedType('Trẻ em')}
        />
      </div>
      <div className="flex flex-col gap-4 p-3 mb-4 ">
        <div>
          <p className="text-base font-medium">Khách Tham Quan </p>
        </div>
        <div>
          <ProductCard
            icon={<Icons.person style={{ fontSize: '4rem' }} />}
            title="Người lớn"
            price="100,000 VNĐ"
            onAdd={() => console.log('Đã thêm sản phẩm')}
          />
        </div>
      </div>
    </>
  );
};
export default Ticket;
