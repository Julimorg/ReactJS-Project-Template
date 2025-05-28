import { useState, useEffect } from 'react';

interface Props {
  onChange: (user: { name: string; phone: string; email: string }) => void;
}

const UserForm: React.FC<Props> = ({ onChange }) => {
  const [user, setUser] = useState({ name: '', phone: '', email: '' });

  useEffect(() => {
    onChange(user);
  }, [user]);

  return (
    <div className="flex-1 pr-4 space-y-3">
      <input
        className="w-full p-2 text-sm border rounded"
        placeholder="Tên"
        onChange={(e) => setUser({ ...user, name: e.target.value })}
      />
      <input
        className="w-full p-2 text-sm border rounded"
        placeholder="Sđt"
        onChange={(e) => setUser({ ...user, phone: e.target.value })}
      />
      <input
        className="w-full p-2 text-sm border rounded"
        placeholder="Địa chỉ Email"
        onChange={(e) => setUser({ ...user, email: e.target.value })}
      />
    </div>
  );
};

export default UserForm;
