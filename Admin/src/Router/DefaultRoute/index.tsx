import { Routes, Route, Outlet } from 'react-router-dom';
import Sidebar from '@/Components/SideBar/SideBar';
import Login from '@/Auth/Login';
import Dashboard from '@/Page/DashBoard/Dashboard';
import Ticket from '@/Page/ManageTicket/Ticket/Ticket';
import TicketNotApplicable from '@/Page/ManageTicket/TicketNotApplicable/TicketNotApplicable';
import ManageCouponCodes from '@/Page/ManageTicket/ManageCouponCodes/ManageCouponCodes';
import DiscountedTickets from '@/Page/ManageTicket/DiscountedTickets/DiscountedTickets';
import DevicePos  from '@/Page/SystemManagement/Device/DevicePos/DevicePos';
import DevicePrinter from '@/Page/SystemManagement/Device/DevicePrinter/DevicePrinter';
import DeviceScan from '@/Page/SystemManagement/Device/DeviceScan/DeviceScan';
import DeviceKisok from '@/Page/SystemManagement/Device/DeviceKiosk/DeviceKiosk';
import Users from '@/Page/SystemManagement/Users/Users';
import Shifts from '@/Page/SystemManagement/Shifts/Shifts';
import SystemSettings from '@/Page/SystemSettings/SystemSettings';
import ReportingAndAnalysis from '@/Page/ReportingAndAnalysis/ReportingAndAnalysis';
import Channel from '@/Page/SystemManagement/Channels/Channels';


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
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tickets" element={<Ticket />} />
        <Route path="/ticketNotApplicable" element={<TicketNotApplicable />} />
        <Route path="/manageCouponCodes" element={<ManageCouponCodes />} />
        <Route path="/discountedTickets" element={<DiscountedTickets />} />
        <Route path="/devicePos" element={<DevicePos />} />
        <Route path="/devicePrinter" element={<DevicePrinter />} />
        <Route path="/deviceScan" element={<DeviceScan />} />
        <Route path="/deviceKiosk" element={<DeviceKisok />} />
        <Route path="/users" element={<Users />} />
        <Route path="/shifts" element={<Shifts />} />
        <Route path="/reportingAndAnalysis" element={<ReportingAndAnalysis />} />
        <Route path="/settings" element={<SystemSettings />} />
        <Route path="/channels" element={<Channel />} />
      </Route>
    </Routes>
  );
};

export default DefaultRouter;
