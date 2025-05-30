import React from 'react';
import { Icons } from '@/Components/Icons';

interface ProductCardProps {
  imageUrl?: string;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  price: number | string;
  onAdd?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  imageUrl,
  icon,
  title,
  description,
  price,
  onAdd,
}) => {
  return (
    <div className="flex items-center gap-4 border border-gray-300 rounded-lg p-3 w-[36rem] h-[150px] bg-white mt-[5px]">
      <div className="w-[120px] h-[120px] flex items-center justify-center">
        {icon ? (
          icon
        ) : imageUrl ? (
          <img src={imageUrl} alt={title} className="object-cover w-full h-full rounded-md" />
        ) : null}
      </div>

      <div className="flex-1">
        <div className="text-2xl text-gray-800">{title}</div>
        <div className="text-2xl text-gray-800">{description}</div>
        <div className="text-xl font-bold text-green-600">{price}</div>
      </div>

      <button
        onClick={onAdd}
        className="flex items-center justify-center transition bg-green-500 rounded-full w-14 h-14 hover:bg-green-600"
      >
        <Icons.PlusProduct className="text-[2rem] text-white" />
      </button>
    </div>
  );
};

export default ProductCard;
