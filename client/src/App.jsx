import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import AppLayout from './components/AppLayout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import Transactions from './pages/Transactions';
import Settings from './pages/Settings';
import Checkout from './pages/Checkout';
import Success from './pages/Success';
import UsageAnalytics from './pages/UsageAnalytics';
import GridStatus from './pages/GridStatus';
import Payment from './pages/Payment';
import PaymentSimulation from './pages/PaymentSimulation';
import LiveGeneration from './pages/LiveGeneration';
import ErrorBoundary from './ErrorBoundary';
import React from 'react';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0d59f2] mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

function App() {
  const { user, loading } = useContext(AuthContext);

  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={loading ? <div className="flex items-center justify-center h-screen">Loading...</div> : (user ? <Navigate to="/dashboard" replace /> : <LandingPage />)} />
          <Route path="/login" element={loading ? <div className="flex items-center justify-center h-screen">Loading...</div> : (user ? <Navigate to="/dashboard" replace /> : <Login />)} />
          <Route path="/register" element={loading ? <div className="flex items-center justify-center h-screen">Loading...</div> : (user ? <Navigate to="/dashboard" replace /> : <Register />)} />

          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="marketplace" element={<Marketplace />} />
            <Route path="transactions" element={<Transactions />} />
            <Route path="settings" element={<Settings />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="usage" element={<UsageAnalytics />} />
            <Route path="grid-status" element={<GridStatus />} />
            <Route path="payment" element={<Payment />} />
            <Route path="payment-simulation" element={<PaymentSimulation />} />
            <Route path="live-generation" element={<LiveGeneration />} />
          </Route>
          <Route path="/success" element={<ProtectedRoute><Success /></ProtectedRoute>} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;