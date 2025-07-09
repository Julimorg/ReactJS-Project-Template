import { Outlet, Route, Routes } from 'react-router-dom';
import Dashboard from '@/Page/hello/hello';
import Sidebar from '@/Components/SideBar/SideBar';
import Users from '@/Page/Users/Users';
import AddUsers from '@/Page/Users/Components/AddUsers';
import Permission from '@/Page/Permission/Permission';
import Login from '@/Auth/Login';


const DefaultRouter = () => {
  const LayoutWithNavbar = () => (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-4 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );

  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route element={<LayoutWithNavbar />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/role-permission" element={<Permission />} />
        <Route path="/add-user" element={<AddUsers />} />
        <Route path="/company-management" element={<Users />} />
      </Route>
    </Routes>
  );
};

export default DefaultRouter;
