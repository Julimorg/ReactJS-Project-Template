import { Routes, Route, Outlet } from 'react-router-dom';
import Sidebar from '@/Components/SideBar/SideBar';
import Login from '@/Auth/Login';
import AboutPage from '@/Page/Home';
import Dashboard from '@/Page/Dashboard/Dashboard';
import Ticket from '@/Page/Ticket/Ticket';
import TicketNotApplicable from '@/Page/TicketNotApplicable/TicketNotApplicable';
import ManageCouponCodes from '@/Page/ManageCouponCodes/ManageCouponCodes';
import DiscountedTickets from '@/Page/DiscountedTickets/DiscountedTickets';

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
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tickets" element={<Ticket />} />
        <Route path="/ticketNotApplicable" element={<TicketNotApplicable />} />
        <Route path="/manageCouponCodes" element={<ManageCouponCodes />} />
        <Route path="/discountedTickets" element={<DiscountedTickets />} />
      </Route>
    </Routes>
  );
};

export default DefaultRouter;
