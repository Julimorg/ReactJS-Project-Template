import Login from '@/Auth/Login';
import Logout from '@/Auth/LogOut';
import Dashboard from '@/Pages/Dashborad';
import FindTicket from '@/Pages/FindTicket/FindTicketPage';
import Shift from '@/Pages/Shift/ShiftPage';
import Ticket from '@/Pages/Ticket';
import Report from '@/Pages/Report';
import { Routes, Route} from 'react-router-dom';
import DetailTicket from '@/Pages/DetailTicket/DetailTicketPage';

const DefaultRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/ticket" element={<Ticket />} />
      <Route path="/find-ticket" element={<FindTicket />}>
        <Route path="detail-ticket/:contractID" element={<DetailTicket/>} />
      </Route>
      <Route path="/shift" element={<Shift />} />
      <Route path="/report" element={<Report />} />
    </Routes>
  );
};

export default DefaultRouter;
