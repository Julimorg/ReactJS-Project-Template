import React from 'react';

import { Icons } from '@/Components/Icons';

interface ComboCardProps {
  className?: string;
  imageUrl?: string;
  icon?: React.ReactNode;
  title: string;
  description?: string;
  oldPrice: string;
  newPrice: string;
  discountText?: string;
  onAdd?: () => void;
}

const ComboCard: React.FC<ComboCardProps> = ({
  imageUrl,
  icon,
  title,
  description,
  oldPrice,
  newPrice,
  discountText,
  onAdd,
}) => {
  return (
    <div className="border rounded-lg p-3 flex flex-col justify-between relative shadow-sm bg-white w-full max-w-[30.75rem]">
      <div className="flex items-start justify-between mb-2">
        <p className="text-sm font-bold">{title}</p>
        {discountText && (
          <div className="px-2 py-1 text-xs font-semibold text-white bg-green-500 rounded">
            {discountText}
          </div>
        )}
      </div>

      <div className="flex items-center justify-center w-full h-20 mb-2 overflow-hidden rounded-md bg-gray-50">
        {icon ? (
          icon
        ) : imageUrl ? (
          <img
            src={imageUrl}
            alt={title || 'combo image'}
            width={100}
            height={80}
            style={{ objectFit: 'contain' }}
          />
        ) : (
          <div className="text-xs text-gray-400">No image</div>
        )}
      </div>

      {description && <p className="text-xs text-gray-600">{description}</p>}

      <div className="flex items-center justify-between mt-auto">
        <div>
          <p className="text-xs text-gray-400 line-through">{oldPrice}</p>
          <p className="text-sm font-semibold text-green-600">{newPrice}</p>
        </div>
        {onAdd && (
          <button
            onClick={onAdd}
            className="flex items-center justify-center transition bg-green-500 rounded-full w-14 h-14 hover:bg-green-600"
          >
            <Icons.PlusProduct className="text-[2rem]" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ComboCard;
