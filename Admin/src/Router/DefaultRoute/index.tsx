import { Routes, Route, Outlet } from 'react-router-dom';
import Sidebar from '../../Components/SideBar/SideBar';
import Login from '@/Auth/Login';
import DashBoardPage from '@/Page/DashBoard/DashBoardPage';

const DefaultRouter = () => {
  const LayoutWithNavbar = () => (
    <>
      <Sidebar />
      <main className="p-4 mb-[1rem] mt-[6rem]">
        <Outlet />
      </main>
    </>
  );

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      {/* <Route path="/logout" element={<Logout />} /> */}
      <Route element={<LayoutWithNavbar />}>
        <Route path="/dashboard" element={<DashBoardPage />} />
      </Route>
    </Routes>
  );
};

export default DefaultRouter;
