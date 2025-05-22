import React from 'react';
import { Icons } from '@/Components/Icons';

interface ProductCardProps {
  imageUrl?: string;
  icon?: React.ReactNode;
  title: string;
  price: string;
  onAdd?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ imageUrl, icon, title, price, onAdd }) => {
  return (
    <div className="flex items-center gap-4 border border-gray-300 rounded-lg p-3 w-[320px] bg-white">
      <div className="w-[60px] h-[60px] flex items-center justify-center">
        {icon ? (
          icon
        ) : imageUrl ? (
          <img src={imageUrl} alt={title} className="object-cover w-full h-full rounded-md" />
        ) : null}
      </div>

      <div className="flex-1">
        <div className="text-sm text-gray-800">{title}</div>
        <div className="text-base font-bold text-green-600">{price}</div>
      </div>

      <button
        onClick={onAdd}
        className="flex items-center justify-center w-8 h-8 transition bg-green-500 rounded-full hover:bg-green-600"
      >
        <Icons.PlusProduct size={18} color="white" />
      </button>
    </div>
  );
};

export default ProductCard;
