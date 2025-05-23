import React from 'react';
import ButtonText from '@/Components/ButtonText-H';
import { Icons } from '@/Components/Icons';

type ActionType = 'increase' | 'decrease' | 'remove' | 'set';

type SelectedItemProps = {
  title: string;
  price: number;
  quantity: number;
  onAction: (action: ActionType, value?: number) => void;
  type?: string;
};

const SelectedItem: React.FC<SelectedItemProps> = ({ title, price, quantity, onAction, type }) => {
  return (
    <li className="flex items-center justify-between w-full p-2 bg-gray-100 rounded-md gap-x-6">
      <div className="flex-1">
        <p className="text-base font-bold">{title}</p>
        {type && <p className="text-sm text-gray-500">{type}</p>}
      </div>

      <span className="mx-4 text-base font-semibold whitespace-nowrap">
        {price.toLocaleString()} VNĐ
      </span>

      <div className="flex items-center mr-4 space-x-2">
        <ButtonText
          icon={<span>-</span>}
          onClick={() => {
            if (quantity > 1) {
              onAction('decrease');
            } else {
              onAction('remove');
            }
          }}
          className="flex items-center justify-center w-6 h-6 p-0 text-white bg-black border-none rounded-full"
        />

        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => {
            const newQuantity = parseInt(e.target.value);
            if (isNaN(newQuantity)) return;
            onAction('set', newQuantity);
          }}
          className="w-12 text-center border border-gray-300 rounded-md"
        />

        <ButtonText
          icon={<span>+</span>}
          onClick={() => onAction('increase')}
          className="flex items-center justify-center w-6 h-6 p-0 text-white bg-black border-none rounded-full"
          aria-label="Tăng số lượng"
        />
      </div>

      <ButtonText
        icon={
          <span role="img" aria-label="Xóa">
            <Icons.trash />
          </span>
        }
        onClick={() => onAction('remove')}
        className="text-red-500 bg-transparent border-none hover:text-red-700"
        aria-label="Xóa mục đã chọn"
      />
    </li>
  );
};

export default SelectedItem;
