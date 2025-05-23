import React from 'react';

interface ButtonTextProps {
  label?: string;
  icon?: React.ReactNode;
  onClick: () => void;
  selected?: boolean;
  className?: string;
}

const ButtonText: React.FC<ButtonTextProps> = ({ label, icon, onClick, selected, className }) => {
  const defaultClass = `inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-2xl font-semibold transition ${
    selected
      ? 'bg-green-100 text-black border-green-300'
      : 'bg-white text-gray-700 border-gray-300 hover:bg-green-200'
  }`;

  return (
    <button onClick={onClick} className={className ? className : defaultClass}>
      {icon && <span className="text-base">{icon}</span>}
      {label}
    </button>
  );
};

export default ButtonText;
