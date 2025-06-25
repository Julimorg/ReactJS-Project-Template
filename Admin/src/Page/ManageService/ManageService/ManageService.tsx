import Header from '@/Components/Header/Header';
import ServiceManager from './Components/TableManageService';

const ManageService = () => {
  return (
    <div className="p-6">
      <Header />
      <div className="flex items-center justify-center w-full h-16">
        <h1 className="text-2xl font-bold text-center text-gray-800">Quản lý vé</h1>
      </div>
      <ServiceManager />
    </div>
  );
};

export default ManageService;
