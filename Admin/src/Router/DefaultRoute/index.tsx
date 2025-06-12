import { Routes, Route, Outlet } from 'react-router-dom';
import Sidebar from '@/Components/SideBar/SideBar';
import Login from '@/Auth/Login';
import AboutPage from '@/Page/Home';

const DefaultRouter = () => {
  const LayoutWithNavbar = () => (
    <>
  <div className="flex min-h-screen">
    <Sidebar />
    <main className="flex-1 p-4 bg-gray-100">
      <Outlet />
    </main>
  </div>
    </>
  );

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route element={<LayoutWithNavbar />}>
        <Route path="/hello" element={<AboutPage />} />
      </Route>
    </Routes>
  );
};

export default DefaultRouter;
