import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleProtectedRoute from "./components/RoleProtectedRoute";
import RfqRequestForm from "./pages/rfq/RfqRequestForm";
import RfqDetail from "./pages/rfq/RfqDetail";
import MyRfqs from "./pages/customer/MyRfqs";
import RfqQueue from "./pages/sales/RfqQueue";
import MyOrders from "./pages/orders/MyOrders";
import OrderDetail from "./pages/orders/OrderDetail";
import DashboardRouter from "./pages/DashboardRouter";
import AllQuotations from "./pages/admin/AllQuotations";
import ActivityLog from "./pages/admin/ActivityLog";

function App() {
   return (
     <AuthProvider>
     <CartProvider>
     <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/request-quote" element={<ProtectedRoute><RfqRequestForm /></ProtectedRoute>} />
          <Route path="/my-rfqs" element={<ProtectedRoute><MyRfqs /></ProtectedRoute>} />
          <Route path="/my-rfqs/:id" element={<ProtectedRoute><RfqDetail /></ProtectedRoute>} />
          <Route
            path="/sales/rfqs"
            element={
              <RoleProtectedRoute allowedRoles={["sales_executive", "admin"]}>
                <RfqQueue />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/sales/rfqs/:id"
            element={
              <RoleProtectedRoute allowedRoles={["sales_executive", "admin"]}>
                <RfqDetail />
              </RoleProtectedRoute>
            }
          />
          <Route path="/orders" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />
          <Route path="/orders/:id" element={<ProtectedRoute><OrderDetail /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardRouter /></ProtectedRoute>} />
          <Route
            path="/quotations"
            element={
              <RoleProtectedRoute allowedRoles={["sales_executive", "admin"]}>
                <AllQuotations />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/activity-log"
            element={
              <RoleProtectedRoute allowedRoles={["sales_executive", "admin"]}>
                <ActivityLog />
              </RoleProtectedRoute>
            }
          />
        </Route>

        <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>}
/>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
    </CartProvider>
    </AuthProvider>
  );
}

export default App;
  