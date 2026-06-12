import { useAuth } from '../../context/AuthContext';
import Dashboard from './Dashboard';
import FamilyDashboard from './FamilyDashboard';
import CaregiverDashboard from './CaregiverDashboard';
import AdminPanel from './AdminPanel';

const DashboardIndex = () => {
  const { user } = useAuth();
  const role = user?.role || 'elderly';

  if (role === 'family') return <FamilyDashboard />;
  if (role === 'caregiver') return <CaregiverDashboard />;
  if (role === 'admin') return <AdminPanel />;
  return <Dashboard />;
};

export default DashboardIndex;
