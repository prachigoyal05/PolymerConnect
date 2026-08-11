import { useAuth } from "../context/AuthContext";
import AdminDashboard from "./admin/AdminDashboard";
import CustomerDashboard from "./customer/CustomerDashboard";

const DashboardRouter = () => {
  const { role, loading } = useAuth();

  if (loading) return null;

  // Sales executives and admins share one staff dashboard.
  if (role === "admin" || role === "sales_executive") return <AdminDashboard />;
  return <CustomerDashboard />;
};

export default DashboardRouter;
