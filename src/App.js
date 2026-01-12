import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RoleSelect from "./pages/RoleSelect";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CustomerDashboard from "./pages/CustomerDashboard";
import MyVehicles from "./pages/MyVehicles";
import AddVehicle from "./pages/AddVehicle";
import BookService from "./pages/BookService";
import ServiceHistory from "./pages/ServiceHistory";
import Invoice from "./pages/Invoice";
import InvoiceList from "./pages/InvoiceList";
import Profile from "./pages/Profile";
import MechanicDashboard from "./pages/MechanicDashboard";
import JobCard from "./pages/JobCard";
import Inventory from "./pages/Inventory";
import AdminServiceRequests from "./pages/AdminServiceRequests";
import AssignedJobs from "./pages/AssignedJobs";
import MechanicProfile from "./pages/MechanicProfile";
import MechanicInvoices from "./pages/MechanicInvoices";
import AdminDashboard from "./pages/AdminDashboard";
import AdminInventory from "./pages/AdminInventory";
import AdminInvoices from "./pages/AdminInvoices";
import AdminUsers from "./pages/AdminUsers";
import AdminReports from "./pages/AdminReports";
import ProtectedRoute from "./components/ProtectedRoute";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/select-role" element={<RoleSelect />} />
        <Route path="/login/:role" element={<Login />} />
        <Route path="/register/:role" element={<Register />} />
        
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />


        <Route
          path="/customer/dashboard"
          element={
            <ProtectedRoute role="customer">
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />
        
        <Route path="/customer/vehicles" element={<MyVehicles />} />
        <Route path="/customer/add-vehicle" element={<AddVehicle />} />
        <Route path="/customer/book-service" element={<BookService />} />
        <Route path="/customer/service-history" element={<ServiceHistory />} />
        <Route path="/customer/invoice/:serviceId" element={<Invoice />} />
        <Route path="/customer/profile" element={<Profile />} />
        <Route path="/customer/invoices" element={<InvoiceList />} />
        <Route path="/customer/invoice/:serviceId" element={<Invoice />} />

        <Route
          path="/mechanic/dashboard"
          element={
            <ProtectedRoute role="mechanic">
              <MechanicDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/mechanic/job-card/:id" element={<JobCard />} />
        <Route path="/mechanic/inventory" element={<Inventory />} />
        <Route path="/admin/service-requests" element={<AdminServiceRequests />} />
        <Route path="/mechanic/assigned-jobs" element={<AssignedJobs />} />
        <Route path="/mechanic/profile" element={<MechanicProfile />} />
        <Route path="/mechanic/invoices" element={<MechanicInvoices />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />


        <Route path="/admin/inventory" element={<AdminInventory />} />
        <Route path="/admin/invoices" element={<AdminInvoices />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        

      </Routes>
    </Router>
  );
}

export default App;

