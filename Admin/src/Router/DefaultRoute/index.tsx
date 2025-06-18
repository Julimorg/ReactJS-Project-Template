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
import AddTicketForm from '@/Page/ManageTicket/Ticket/Components/AddTicketForm';
import DeleteTicket from '@/Page/ManageTicket/Ticket/Components/DeleteTicket';
import EditTicket from '@/Page/ManageTicket/Ticket/Components/EditTicket';
import AddVoucher from '@/Page/ManageTicket/TicketNotApplicable/Components/AddVoucher';
import EditVoucher from '@/Page/ManageTicket/TicketNotApplicable/Components/EditVoucher';
import SettingsPos from '@/Page/SystemManagement/Device/DevicePos/Components/SettingsPos';
import SettingsKiosk from '@/Page/SystemManagement/Device/DeviceKiosk/Components/SettingsKiosk';
import SettingsScan from '@/Page/SystemManagement/Device/DeviceScan/Components/SettingsScan';
import SettingsPrinter from '@/Page/SystemManagement/Device/DevicePrinter/Components/SettingsPrinter';
import AddUsers from '@/Page/SystemManagement/Users/Components/AddUsers';
import EditUsers from '@/Page/SystemManagement/Users/Components/EditUsers';
import AddShift from '@/Page/SystemManagement/Shifts/Components/AddShift';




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
        <Route path="/add-ticket" element={<AddTicketForm />} />
        <Route path="/edit-ticket" element={<EditTicket />} />
        <Route path="/delete-ticket" element={<DeleteTicket />} />
        <Route path="/add-voucher" element={<AddVoucher />} />
        <Route path="/edit-voucher" element={<EditVoucher />} />
        <Route path="/settings-pos" element={<SettingsPos />} />
        <Route path="/settings-kiosk" element={<SettingsKiosk />} />
        <Route path="/settings-scan" element={<SettingsScan />} />
        <Route path="/settings-printer" element={<SettingsPrinter />} />
        <Route path="/add-users" element={<AddUsers />} />
        <Route path="/settings-users" element={<EditUsers />} />
        <Route path="/add-shift" element={<AddShift />} />
      </Route>
    </Routes>
  );
};

export default DefaultRouter;
