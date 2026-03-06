import { ShieldCheck } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Success() {
  const location = useLocation();
  const navigate = useNavigate();
  const amount = location.state?.finalAmount || '0.00';
  const seller = location.state?.seller || 'Seller';

  return (
    <div className="max-w-md mx-auto mt-20 text-center">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 relative">
          <ShieldCheck className="w-12 h-12" />
          <div className="absolute top-0 right-0 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
      </div>
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Payment Successful!</h1>
      <p className="text-gray-500 mb-8">You successfully sent $${amount} to {seller} for clean energy.</p>
      
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 text-left shadow-sm">
          <p className="text-sm text-gray-500 mb-2 flex justify-between"><span>Status</span> <span className="font-bold text-green-600">Completed</span></p>
          <p className="text-sm text-gray-500 mb-2 flex justify-between"><span>Transaction ID</span> <span className="font-mono text-gray-900">#TX-{Math.floor(Math.random()*1000000)}</span></p>
          <div className="border-t border-gray-100 my-4 pt-4 flex justify-between">
              <span className="font-bold text-gray-900">Amount Paid</span>
              <span className="font-bold text-gray-900">{amount}</span>
          </div>
      </div>

      <button onClick={() => navigate('/dashboard')} className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-primary/20">
          Return to Dashboard
      </button>
    </div>
  );
}