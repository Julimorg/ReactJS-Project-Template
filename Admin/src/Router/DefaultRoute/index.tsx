import { Routes, Route, Outlet } from 'react-router-dom';
import Sidebar from '@/Components/SideBar/SideBar';
import Login from '@/Auth/Login';
import Dashboard from '@/Page/DashBoard/Dashboard';
import Ticket from '@/Page/ManageService/Ticket/Ticket';

import DevicePos from '@/Page/SystemManagement/Device/DevicePos/DevicePos';
import DevicePrinter from '@/Page/SystemManagement/Device/DevicePrinter/DevicePrinter';
import DeviceScan from '@/Page/SystemManagement/Device/DeviceScan/DeviceScan';
import DeviceKisok from '@/Page/SystemManagement/Device/DeviceKiosk/DeviceKiosk';
import Users from '@/Page/SystemManagement/Users/Users';
import Shifts from '@/Page/SystemManagement/Shifts/Shifts';
import SystemSettings from '@/Page/SystemSettings/SystemSettings';
import ReportingAndAnalysis from '@/Page/ReportingAndAnalysis/ReportingAndAnalysis';
import Channel from '@/Page/SystemManagement/Channels/Channels';

import EditTicket from '@/Page/ManageService/Ticket/Components/EditTicket';

import SettingsPos from '@/Page/SystemManagement/Device/DevicePos/Components/SettingsPos';
import SettingsKiosk from '@/Page/SystemManagement/Device/DeviceKiosk/Components/SettingsKiosk';
import SettingsScan from '@/Page/SystemManagement/Device/DeviceScan/Components/SettingsScan';
import SettingsPrinter from '@/Page/SystemManagement/Device/DevicePrinter/Components/SettingsPrinter';
import AddUsers from '@/Page/SystemManagement/Users/Components/AddUsers';
import EditUsers from '@/Page/SystemManagement/Users/Components/EditUsers';
import AddShift from '@/Page/SystemManagement/Shifts/Components/AddShift';
import ManageService from '@/Page/ManageService/ManageService/ManageService';
import CreateService from '@/Page/ManageService/Ticket/Components/CreateService';
import ServiceDiscount from '@/Page/ManageService/DiscountService/ServiceDiscount';
import EditDisountService from '@/Page/ManageService/DiscountService/Components/EditVoucher';
import EditProfile from '@/Page/EditProfile/EditProfile';
import Transaction from '@/Page/ManageService/Transaction/Transaction';
import TransactionDetail from '@/Page/ManageService/Transaction/Components/TransactionDetail';
import GateManagement from '@/Page/SystemManagement/Gate/GateManagement';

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

        <Route path="/servicediscount" element={<ServiceDiscount />} />
        <Route path="/manageCouponCodes" element={<ManageService />} />

        <Route path="/devicePos" element={<DevicePos />} />
        <Route path="/devicePrinter" element={<DevicePrinter />} />
        <Route path="/deviceScan" element={<DeviceScan />} />
        <Route path="/deviceKiosk" element={<DeviceKisok />} />
        <Route path="/users" element={<Users />} />
        <Route path="/shifts" element={<Shifts />} />
        <Route path="/reportingAndAnalysis" element={<ReportingAndAnalysis />} />
        <Route path="/settings" element={<SystemSettings />} />
        <Route path="/channels" element={<Channel />} />
        <Route path="/create-ticket" element={<CreateService />} />
        <Route path="/edit-ticket/:id" element={<EditTicket />} />
        {/* <Route path="/add-ticket" element={<AddTicketForm />} /> */}
        <Route path="/edit-ticket" element={<EditTicket />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/manageTransaction" element={<Transaction />} />

        <Route path="/edit-discountservice" element={<EditDisountService />} />
        <Route path="/transaction-detail/:cart_id" element={<TransactionDetail />} />
        <Route path="/manage-gate" element={<GateManagement />} />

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
