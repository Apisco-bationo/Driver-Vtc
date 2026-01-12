import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginScreen from "./pages/auth/LoginScreen";
import OtpScreen from "./pages/auth/OtpScreen";
import DashboardScreen from "./pages/dashboard/DashboardScreen";
import PaymentsScreen from "./pages/payments/PaymentsScreen";
import VehicleScreen from "./pages/vehicle/VehicleScreen";
import StatsScreen from "./pages/stats/StatsScreen";
import ProfileScreen from "./pages/profile/ProfileScreen";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginScreen />} />
          <Route path="/otp" element={<OtpScreen />} />
          <Route path="/dashboard" element={<DashboardScreen />} />
          <Route path="/payments" element={<PaymentsScreen />} />
          <Route path="/vehicle" element={<VehicleScreen />} />
          <Route path="/stats" element={<StatsScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
