const fs = require('fs');
const path = require('path');

const files = {
    'client/src/pages/Marketplace.jsx': `import { useEffect, useState } from 'react';
import axios from 'axios';
import { ShieldCheck, Leaf, Search, Zap, ArrowDownToLine } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Marketplace() {
  const [listings, setListings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await axios.get('http://localhost:5000/marketplace');
        setListings(res.data);
      } catch (err) { console.error(err); }
    };
    fetchListings();
  }, []);

  // Mock initial listings if backend is empty to match design
  const displayListings = listings.length > 0 ? listings : [
    { _id: '1', sellerId: { name: 'Sarah Jenkins', upiId: 'sarah@okbank' }, energyAmount: 12.5, pricePerUnit: 0.10, rating: 4.9, sales: 120, type: 'SOLAR' },
    { _id: '2', sellerId: { name: 'Green Oaks Apt', upiId: 'greenoaks@upi' }, energyAmount: 45.0, pricePerUnit: 0.11, rating: 4.8, sales: 850, type: 'WIND/SOLAR' },
    { _id: '3', sellerId: { name: 'Elena Thompson', upiId: 'elena@pay' }, energyAmount: 8.2, pricePerUnit: 0.09, rating: 5.0, sales: 42, type: 'STORAGE' }
  ];

  const handleBuy = (listing) => {
    navigate('/checkout', { state: { listing } });
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white p-6 rounded-2xl border border-gray-200 mb-8 flex items-center justify-between">
         <div>
             <h1 className="text-2xl font-bold text-gray-900">Nearby Sellers</h1>
             <p className="text-gray-500 text-sm mt-1">Buy clean energy directly from your community.</p>
         </div>
         <div className="flex items-center gap-3">
             <button className="bg-primary hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-full text-sm flex items-center gap-2 transition"><ShieldCheck className="w-4 h-4"/> Lowest Price</button>
             <button className="bg-white border border-gray-200 text-gray-700 font-medium px-4 py-2 rounded-full text-sm hover:bg-gray-50 transition">Nearest</button>
             <button className="bg-white border border-gray-200 text-gray-700 font-medium px-4 py-2 rounded-full text-sm hover:bg-gray-50 transition flex items-center gap-2"><Leaf className="w-4 h-4 text-green-600"/> Cleanest Mix</button>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {displayListings.map((listing) => (
             <div key={listing._id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col justify-between">
                 <div className="flex justify-between items-start mb-6">
                     <div className="flex items-center gap-3">
                         <div className="relative">
                             <img src="https://i.pravatar.cc/150?u=a042581f4e29026704" alt="Seller" className="w-12 h-12 rounded-full hidden" />
                             <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-lg font-bold">
                                {listing.sellerId?.name?.charAt(0) || 'U'}
                             </div>
                             <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                         </div>
                         <div>
                             <h3 className="font-bold text-gray-900 flex items-center gap-1">{listing.sellerId?.name} <ShieldCheck className="w-4 h-4 text-blue-500" /></h3>
                             <p className="text-xs text-gray-500 flex items-center gap-1">📍 0.2 km away</p>
                         </div>
                     </div>
                     <span className={\`text-[10px] font-bold px-2 py-1 rounded-md uppercase \${listing.type === 'SOLAR' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}\`}>☀ {listing.type}</span>
                 </div>
                 
                 <div className="flex items-end justify-between mb-6">
                     <div>
                         <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Available</p>
                         <p className="text-2xl font-black text-primary">{listing.energyAmount.toFixed(1)} kWh</p>
                     </div>
                     <div className="text-right">
                         <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Price</p>
                         <p className="text-xl font-bold text-gray-900">$\${listing.pricePerUnit}<span className="text-xs font-normal text-gray-500">/kWh</span></p>
                     </div>
                 </div>

                 <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                     <p className="text-xs font-medium text-gray-700 flex items-center gap-1">⭐ {listing.rating || '4.9'} <span className="text-gray-400 font-normal">({listing.sales || 120} sales)</span></p>
                     <button onClick={() => handleBuy(listing)} className="bg-primary hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-full text-sm transition focus:ring-4 focus:ring-blue-100">
                         Buy Now
                     </button>
                 </div>
             </div>
         ))}
      </div>
    </div>
  );
}`,

    'client/src/pages/Checkout.jsx': `import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';
import { ShieldCheck, Leaf, Lock } from 'lucide-react';

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const listing = location.state?.listing;
  const [loading, setLoading] = useState(false);
  const [upi, setUpi] = useState('user@upi');

  if (!listing) return <div className="p-8">No listing selected. <button onClick={() => navigate('/marketplace')} className="text-primary underline">Go back</button></div>;

  const totalCost = (listing.energyAmount * listing.pricePerUnit).toFixed(2);
  const fee = (totalCost * 0.02).toFixed(2);
  const finalAmount = (parseFloat(totalCost) + parseFloat(fee)).toFixed(2);

  const handlePayment = async () => {
    setLoading(true);
    try {
      if (listing._id && listing._id.length > 5) { // Assuming it's a real DB ID and not mock
         await axios.post('http://localhost:5000/buy', { listingId: listing._id });
      } else {
         // Mock delay for UI
         await new Promise(resolve => setTimeout(resolve, 1500));
      }
      navigate('/success', { state: { finalAmount, seller: listing.sellerId.name, amount: listing.energyAmount } });
    } catch (err) {
      alert('Payment failed');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-start">
      <div>
         <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Purchase</h1>
         <p className="text-gray-500 mb-8">Review your solar energy transaction details from {listing.sellerId.name}.</p>
         
         <div className="bg-white p-6 rounded-2xl border border-gray-200 mb-6 flex items-center gap-4">
             <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-500">{listing.sellerId.name.charAt(0)}</div>
             <div>
                 <h3 className="font-bold text-gray-900 flex items-center gap-1">{listing.sellerId.name} <ShieldCheck className="w-4 h-4 text-blue-500" /></h3>
                 <p className="text-sm text-gray-500">Verified Solar Producer • ⭐ 4.9</p>
             </div>
         </div>

         <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-6">
            <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 font-semibold text-gray-900 flex items-center gap-2">
                📄 Order Summary
            </div>
            <div className="p-6 space-y-4">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Energy Amount</span>
                    <span className="font-bold text-gray-900">{listing.energyAmount} kWh</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Rate per Unit</span>
                    <span className="font-bold text-gray-900">$\${listing.pricePerUnit} / kWh</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Network Fee (2%)</span>
                    <span className="font-bold text-gray-900">$\${fee}</span>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                    <span className="font-bold text-gray-900">Total Cost</span>
                    <span className="text-3xl font-extrabold text-primary">$\${finalAmount}</span>
                </div>
            </div>
         </div>

         <div className="bg-green-50 border border-green-100 rounded-2xl p-6 flex gap-4">
             <div className="bg-green-100 p-2 rounded-full h-fit"><Leaf className="w-5 h-5 text-green-600" /></div>
             <div>
                 <h4 className="font-bold text-green-800 text-sm mb-1">Environmental Impact</h4>
                 <p className="text-green-700 text-xs leading-relaxed">By choosing peer-to-peer solar, you are preventing approximately <span className="font-bold">58.2 kg</span> of CO2 emissions with this single transaction.</p>
             </div>
         </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xl shadow-gray-200/50">
          <h2 className="text-xl font-bold text-gray-900 mb-1">Secure Payment</h2>
          <p className="text-sm text-gray-500 mb-6">Choose your preferred payment method</p>

          <div className="flex bg-gray-50 p-1 rounded-lg mb-8">
              <button className="flex-1 bg-white text-primary font-bold shadow-sm py-2 rounded-md text-sm">UPI</button>
              <button className="flex-1 text-gray-500 font-medium py-2 rounded-md text-sm hover:text-gray-900 transition">Card</button>
              <button className="flex-1 text-gray-500 font-medium py-2 rounded-md text-sm hover:text-gray-900 transition">Net Banking</button>
          </div>

          <div className="border border-gray-200 rounded-2xl p-6 mb-8 text-center flex flex-col items-center shadow-inner bg-gray-50/50">
              <div className="bg-orange-400 w-32 h-32 rounded-xl mb-4 p-2 shadow-lg flex items-center justify-center">
                  <div className="bg-white w-full h-full rounded-lg flex items-center justify-center relative">
                      <div className="bg-gray-800 w-16 h-16 opacity-30"></div>
                      <span className="text-[8px] absolute top-1 font-bold">UPI</span>
                  </div>
              </div>
              <p className="text-sm text-gray-600 max-w-xs">Scan QR code using any UPI app (GPay, PhonePe, Paytm)</p>
          </div>

          <div className="relative flex items-center py-4 mb-4">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="flex-shrink-0 mx-4 text-gray-400 text-xs italic">or enter UPI ID manually</span>
              <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <div className="mb-6">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">UPI ID</label>
              <div className="relative">
                  <input type="text" value={upi} onChange={(e) => setUpi(e.target.value)} className="w-full border border-gray-300 rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm font-medium" />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-lg transition">Verify</button>
              </div>
          </div>

          <button onClick={handlePayment} disabled={loading} className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 transition disabled:opacity-70">
              {loading ? 'Processing...' : 'Complete Payment'} <span className="text-lg">→</span>
          </button>

          <div className="flex justify-center gap-8 mt-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3"/> PCI Compliant</span>
              <span className="flex items-center gap-1"><Lock className="w-3 h-3"/> Secure SSL</span>
          </div>
      </div>
    </div>
  );
}`,

    'client/src/pages/Transactions.jsx': `import { useEffect, useState } from 'react';
import axios from 'axios';
import { Download, Plus, Tag, DollarSign, Filter } from 'lucide-react';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchTxs = async () => {
      try {
        const res = await axios.get('http://localhost:5000/transactions');
        if(res.data.length > 0) setTransactions(res.data);
      } catch (err) { console.error(err); }
    };
    fetchTxs();
  }, []);

  const displayTxs = transactions.length > 0 ? transactions : [
    { _id: 'TX-942051', createdAt: '2023-10-24T12:00:00', type: 'Energy Sold', energyAmount: 45.5, rate: 0.14, totalAmount: 6.37, status: 'Completed' },
    { _id: 'TX-941988', createdAt: '2023-10-24T09:30:00', type: 'Energy Bought', energyAmount: 12.0, rate: 0.18, totalAmount: 2.16, status: 'Pending' },
    { _id: 'TX-941724', createdAt: '2023-10-23T15:20:00', type: 'Energy Sold', energyAmount: 124.2, rate: 0.13, totalAmount: 16.14, status: 'Completed' },
    { _id: 'TX-940552', createdAt: '2023-10-22T11:10:00', type: 'Energy Sold', energyAmount: 82.0, rate: 0.14, totalAmount: 11.48, status: 'Completed' },
    { _id: 'TX-940012', createdAt: '2023-10-21T08:05:00', type: 'Energy Bought', energyAmount: 30.0, rate: 0.17, totalAmount: 5.10, status: 'Completed' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-end mb-8">
         <div>
             <h1 className="text-3xl font-bold text-gray-900">Transaction History</h1>
             <p className="text-gray-500 mt-1">Manage and track your energy trading activity.</p>
         </div>
         <div className="flex gap-3">
             <button className="bg-white border border-gray-200 text-gray-700 font-medium px-4 py-2 rounded-xl hover:bg-gray-50 transition flex items-center gap-2 text-sm"><Download className="w-4 h-4"/> Download Report</button>
             <button className="bg-primary hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-xl transition flex items-center gap-2 text-sm shadow-md shadow-primary/20"><Plus className="w-4 h-4"/> New Trade</button>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex justify-between items-center">
             <div>
                 <p className="text-gray-500 text-sm font-medium mb-1">Total Sold this Month</p>
                 <p className="text-4xl font-extrabold text-gray-900">1,420 <span className="text-xl text-gray-400 font-medium">kWh</span></p>
                 <p className="text-xs text-green-600 font-bold mt-2 flex items-center gap-1">📈 +12% <span className="text-gray-400 font-normal">vs last month</span></p>
             </div>
             <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center text-primary"><Tag className="w-6 h-6"/></div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex justify-between items-center">
             <div>
                 <p className="text-gray-500 text-sm font-medium mb-1">Total Earned</p>
                 <p className="text-4xl font-extrabold text-gray-900">$1,240.50</p>
                 <p className="text-xs text-green-600 font-bold mt-2 flex items-center gap-1">📈 +8.4% <span className="text-gray-400 font-normal">vs last month</span></p>
             </div>
             <div className="bg-green-50 w-12 h-12 rounded-full flex items-center justify-center text-green-600"><DollarSign className="w-6 h-6"/></div>
          </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-gray-200 mb-6 flex gap-4 items-end">
          <div className="flex-1">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Date Range</label>
              <select className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl py-2.5 px-4 outline-none focus:ring-2 focus:ring-primary/20"><option>Last 30 Days</option></select>
          </div>
          <div className="flex-1">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Transaction Type</label>
              <select className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl py-2.5 px-4 outline-none focus:ring-2 focus:ring-primary/20"><option>All Types</option></select>
          </div>
          <div className="flex-1">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Status</label>
              <select className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl py-2.5 px-4 outline-none focus:ring-2 focus:ring-primary/20"><option>All Statuses</option></select>
          </div>
          <button className="bg-gray-100 text-gray-700 font-medium px-6 py-2.5 rounded-xl hover:bg-gray-200 transition flex items-center gap-2 text-sm h-[42px]"><Filter className="w-4 h-4"/> Clear All Filters</button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-[10px] uppercase font-bold text-gray-500 border-b border-gray-200">
                  <tr>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Transaction ID</th>
                      <th className="px-6 py-4">Type</th>
                      <th className="px-6 py-4">Energy Amount</th>
                      <th className="px-6 py-4">Rate</th>
                      <th className="px-6 py-4">Total Amount</th>
                      <th className="px-6 py-4">Status</th>
                  </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                  {displayTxs.map((tx, idx) => {
                      const date = new Date(tx.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                      const isSold = tx.type === 'Energy Sold';
                      return (
                          <tr key={idx} className="hover:bg-gray-50 transition">
                              <td className="px-6 py-5 whitespace-nowrap text-gray-900 font-medium">{date}</td>
                              <td className="px-6 py-5 text-gray-400 font-mono text-xs">{tx._id}</td>
                              <td className="px-6 py-5 flex items-center gap-2 font-medium">
                                  <span className={\`w-2 h-2 rounded-full \${isSold ? 'bg-green-500' : 'bg-primary'}\`}></span>
                                  {tx.type}
                              </td>
                              <td className="px-6 py-5 font-medium">{tx.energyAmount} kWh</td>
                              <td className="px-6 py-5">$\${tx.rate}/kWh</td>
                              <td className="px-6 py-5 font-extrabold text-gray-900">$\${tx.totalAmount}</td>
                              <td className="px-6 py-5">
                                  <span className={\`text-xs font-bold px-3 py-1 rounded-full \${tx.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}\`}>
                                      {tx.status}
                                  </span>
                              </td>
                          </tr>
                      );
                  })}
              </tbody>
          </table>
          <div className="bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-between text-xs text-gray-500">
              <span>Showing 1-5 of 142 transactions</span>
              <div className="flex items-center gap-1">
                  <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center bg-white hover:bg-gray-100">&lsaquo;</button>
                  <button className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">1</button>
                  <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center bg-white hover:bg-gray-100">2</button>
                  <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center bg-white hover:bg-gray-100">3</button>
                  <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center bg-white hover:bg-gray-100">&rsaquo;</button>
              </div>
          </div>
      </div>
    </div>
  );
}`,

    'client/src/pages/Settings.jsx': `import { ShieldCheck, Info } from 'lucide-react';

export default function Settings() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-1">Account Settings</h1>
      <p className="text-gray-500 mb-8">Manage your profile, energy system, and preferences.</p>

      <div className="border-b border-gray-200 mb-8">
          <nav className="flex gap-8 text-sm font-bold">
              <button className="text-gray-500 hover:text-gray-900 pb-4">Profile</button>
              <button className="text-primary border-b-2 border-primary pb-4">Energy System</button>
              <button className="text-gray-500 hover:text-gray-900 pb-4">Payment Methods</button>
              <button className="text-gray-500 hover:text-gray-900 pb-4">Notifications</button>
          </nav>
      </div>

      <div className="mb-10">
          <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Personal Information</h2>
              <button className="text-primary text-sm font-bold hover:underline">Edit Info</button>
          </div>
          
          <div className="bg-white rounded-2xl border border-gray-200 p-8 flex items-start gap-12 shadow-sm">
             <div className="flex flex-col items-center">
                 <div className="w-24 h-24 rounded-full bg-orange-100 border-4 border-white shadow-md relative overflow-hidden mb-3 flex items-center justify-center">
                     <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Profile" />
                 </div>
                 <button className="font-bold text-sm text-gray-900">Change Photo</button>
                 <span className="text-[10px] text-gray-400 mt-1 uppercase">JPG or PNG. Max 800KB</span>
             </div>
             
             <div className="grid grid-cols-2 gap-y-8 gap-x-16 flex-1">
                 <div>
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Full Name</p>
                     <p className="font-semibold text-gray-900">Alex Rivers</p>
                 </div>
                 <div>
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Email Address</p>
                     <p className="font-semibold text-gray-900">a.rivers@echogrid.io</p>
                 </div>
                 <div>
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Phone Number</p>
                     <p className="font-semibold text-gray-900">+1 (555) 0123-4567</p>
                 </div>
                 <div>
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Location</p>
                     <p className="font-semibold text-gray-900">San Francisco, CA</p>
                 </div>
             </div>
          </div>
      </div>

      <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Energy System Configuration</h2>
          
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mb-8">
              <div className="p-6 border-b border-gray-100 flex items-center gap-2 font-bold text-gray-900">
                  <ShieldCheck className="w-5 h-5 text-primary" /> Inverter Hardware
              </div>
              <div className="p-6 bg-gray-50 flex gap-6">
                 <div className="flex-1">
                     <label className="text-xs font-bold text-gray-700 block mb-2">Brand/Manufacturer</label>
                     <select className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none bg-white text-sm focus:ring-2 focus:ring-primary/20"><option>SolarEdge Technologies</option></select>
                 </div>
                 <div className="flex-1">
                     <label className="text-xs font-bold text-gray-700 block mb-2">Model Name</label>
                     <input type="text" className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none bg-white text-sm focus:ring-2 focus:ring-primary/20" value="SE10000H-US" readOnly/>
                 </div>
                 <div className="flex-1">
                     <label className="text-xs font-bold text-gray-700 block mb-2">Serial Number</label>
                     <input type="text" className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none bg-white text-sm focus:ring-2 focus:ring-primary/20" value="SN-829910-X2" readOnly/>
                 </div>
              </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mb-8">
              <div className="p-6 border-b border-gray-100 flex items-center gap-2 font-bold text-gray-900">
                  <ShieldCheck className="w-5 h-5 text-primary" /> Grid Parameters
              </div>
              <div className="p-6 bg-gray-50">
                 <div className="max-w-xs">
                     <label className="text-xs font-bold text-gray-700 block mb-2">Peak Price Limit ($/kWh)</label>
                     <div className="flex gap-4 items-center">
                         <input type="text" className="w-24 border border-gray-300 rounded-xl px-4 py-2.5 outline-none bg-white text-sm focus:ring-2 focus:ring-primary/20" value="0.45" readOnly/>
                         <p className="text-xs text-gray-500 leading-tight">System will switch to battery power when grid prices exceed this threshold.</p>
                     </div>
                 </div>
              </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mb-8">
              <div className="p-6 border-b border-gray-100 flex items-center gap-2 font-bold text-gray-900">
                  <ShieldCheck className="w-5 h-5 text-primary" /> Preferences
              </div>
              <div className="p-6 bg-gray-50 space-y-6">
                 <div className="flex items-center justify-between">
                     <div>
                         <h4 className="font-bold text-gray-900 text-sm">Auto-Sharing</h4>
                         <p className="text-xs text-gray-500 mt-1">Automatically contribute excess solar energy to the community grid during peak demand.</p>
                     </div>
                     <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                         <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow"></div>
                     </div>
                 </div>
                 <hr className="border-gray-200" />
                 <div className="flex items-center justify-between opacity-60">
                     <div>
                         <h4 className="font-bold text-gray-900 text-sm">Smart Optimization</h4>
                         <p className="text-xs text-gray-500 mt-1">Use AI to predict energy usage and optimize battery charging cycles for maximum cost savings.</p>
                     </div>
                     <div className="w-12 h-6 bg-gray-300 rounded-full relative cursor-pointer">
                         <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 shadow"></div>
                     </div>
                 </div>
              </div>
          </div>

          <div className="flex justify-end gap-4 mb-8">
              <button className="px-6 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-bold text-sm hover:bg-gray-50 transition">Discard Changes</button>
              <button className="px-6 py-2.5 rounded-xl bg-primary text-white font-bold text-sm hover:bg-blue-700 shadow-lg shadow-primary/20 transition">Save Settings</button>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex items-start gap-4">
              <div className="bg-primary p-1 rounded-full text-white mt-0.5"><Info className="w-3 h-3" /></div>
              <div>
                  <h4 className="font-bold text-primary text-sm mb-1">Energy Sharing Note</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">When 'Auto-Sharing' is enabled, your system helps stabilize the neighborhood grid. All data shared with the EchoGrid network is anonymized and follows strict privacy protocols. You can view your sharing rewards in the Energy Insights tab.</p>
              </div>
          </div>
      </div>
    </div>
  );
}`,

    'client/src/pages/Success.jsx': `import { ShieldCheck } from 'lucide-react';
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
      <p className="text-gray-500 mb-8">You successfully sent $\${amount} to {seller} for clean energy.</p>
      
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 text-left shadow-sm">
          <p className="text-sm text-gray-500 mb-2 flex justify-between"><span>Status</span> <span className="font-bold text-green-600">Completed</span></p>
          <p className="text-sm text-gray-500 mb-2 flex justify-between"><span>Transaction ID</span> <span className="font-mono text-gray-900">#TX-{Math.floor(Math.random()*1000000)}</span></p>
          <div className="border-t border-gray-100 my-4 pt-4 flex justify-between">
              <span className="font-bold text-gray-900">Amount Paid</span>
              <span className="font-bold text-gray-900">$\${amount}</span>
          </div>
      </div>

      <button onClick={() => navigate('/dashboard')} className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-primary/20">
          Return to Dashboard
      </button>
    </div>
  );
}`
};


for (const [filepath, content] of Object.entries(files)) {
    const fullPath = path.join(__dirname, filepath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content);
}
console.log('Setup Part 2 complete');
