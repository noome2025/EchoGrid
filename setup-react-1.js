const fs = require('fs');
const path = require('path');

const files = {
    'client/src/components/Sidebar.jsx': `import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Zap, ArrowLeftRight, Activity, Settings } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Marketplace', icon: Zap, path: '/marketplace' },
    { name: 'Transactions', icon: ArrowLeftRight, path: '/transactions' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <aside className="w-64 bg-gray-50 border-r border-gray-200 flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-2">
        <div className="bg-primary text-white p-1.5 rounded-lg">
          <Zap className="w-5 h-5" fill="currentColor" />
        </div>
        <div>
          <h1 className="font-bold text-gray-900 leading-tight">EchoGrid</h1>
          <p className="text-xs text-gray-500">Energy Platform</p>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-1 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              \`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors \${
                isActive 
                  ? 'bg-blue-50 text-primary' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }\`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 font-bold overflow-hidden">
             <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="User" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Alex Rivera</p>
            <p className="text-xs text-gray-500">Pro Plan Member</p>
          </div>
        </div>
      </div>
    </aside>
  );
}`,

    'client/src/components/Header.jsx': `import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Bell, Search } from 'lucide-react';
import axios from 'axios';

export default function Header() {
  const { user } = useContext(AuthContext);
  const [meter, setMeter] = useState({ generatedKWh: 0, consumedKWh: 0 });

  useEffect(() => {
    const fetchMeter = async () => {
      try {
        const res = await axios.get('http://localhost:5000/meter/live');
        if (res.data.success && res.data.data) setMeter(res.data.data);
      } catch (err) { console.error(err); }
    };
    fetchMeter();
    const interval = setInterval(fetchMeter, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex-1 max-w-md relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input 
          type="text" 
          placeholder="Find neighbors..." 
          className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-sm font-medium text-gray-600">
           <span className="text-primary border-b-2 border-primary py-5">Marketplace</span>
           <span className="hover:text-gray-900 cursor-pointer">My Grid</span>
           <span className="hover:text-gray-900 cursor-pointer">Community</span>
        </div>

        <div className="flex items-center gap-3 border-l pl-6 border-gray-200">
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">Live Gen: <span className="font-bold text-green-600">{meter.generatedKWh} kW</span></span>
            <button className="p-2 text-gray-400 hover:text-gray-600 bg-gray-50 rounded-full">
            <Bell className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full border-2 border-primary/20 overflow-hidden">
                <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Profile" />
            </div>
        </div>
      </div>
    </header>
  );
}`,

    'client/src/components/AppLayout.jsx': `import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function AppLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}`,

    'client/src/pages/LandingPage.jsx': `import { Link } from 'react-router-dom';
import { Zap, ShieldCheck, Activity, CreditCard } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
        <div className="flex items-center gap-2">
            <div className="bg-primary text-white p-1.5 rounded-lg">
                <Zap className="w-5 h-5" fill="currentColor" />
            </div>
            <span className="font-bold text-xl text-gray-900">EchoGrid</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
            <span className="hover:text-gray-900 cursor-pointer">Product</span>
            <span className="hover:text-gray-900 cursor-pointer">Features</span>
            <span className="hover:text-gray-900 cursor-pointer">How it Works</span>
            <span className="hover:text-gray-900 cursor-pointer">Pricing</span>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium">
            <Link to="/login" className="text-gray-600 hover:text-gray-900">Login</Link>
            <Link to="/register" className="bg-primary text-white px-5 py-2 rounded-full hover:bg-blue-700 transition">Start Sharing</Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-16">
         <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
               <div className="inline-block bg-blue-50 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-6">
                   ✦ Live in 500+ Neighborhoods
               </div>
               <h1 className="text-6xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight">
                  Turn Your Roof into a <span className="text-primary">Power Plant</span>
               </h1>
               <p className="text-lg text-gray-500 mb-8 max-w-md">
                  Automatically share excess solar energy with your neighbors and build a greener community while earning rewards for every kilowatt.
               </p>
               <div className="flex items-center gap-4 mb-10">
                   <Link to="/register" className="bg-primary hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full transition flex items-center gap-2">
                       Start Sharing Now <span className="text-xl">→</span>
                   </Link>
                   <button className="bg-white border border-gray-200 text-gray-700 font-semibold px-6 py-3 rounded-full hover:bg-gray-50 transition">
                       View Demo
                   </button>
               </div>
               <div className="flex items-center gap-3">
                   <div className="flex -space-x-2">
                       <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white"></div>
                       <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white"></div>
                       <div className="w-8 h-8 rounded-full bg-gray-400 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">+</div>
                   </div>
                   <span className="text-xs font-medium text-gray-500">Joined by 12,000+ local providers</span>
               </div>
            </div>
            <div className="relative">
                <div className="bg-gradient-to-tr from-blue-100 to-green-50 rounded-3xl p-4 shadow-2xl relative z-10">
                    <img src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80" alt="Modern solar home" className="rounded-2xl object-cover h-80 w-full" />
                    <div className="absolute bottom-8 left-8 right-8 glass-panel p-4 rounded-xl flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">Live Generation</p>
                            <p className="text-2xl font-extrabold text-gray-900">4.8 kWh <span className="text-sm font-normal text-gray-500">Generated this hour</span></p>
                        </div>
                        <div className="flex items-center gap-2 text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-md">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Active
                        </div>
                    </div>
                </div>
            </div>
         </div>

         <div className="mt-32 text-center">
             <p className="text-primary text-xs font-bold uppercase tracking-widest mb-3">Empowering Independence</p>
             <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Advanced Energy Intelligence</h2>
             <p className="text-gray-500 max-w-2xl mx-auto mb-16">
                 Our platform uses AI-driven protocols and secure grid integration to make peer-to-peer energy sharing effortless and profitable.
             </p>

             <div className="grid md:grid-cols-3 gap-8 text-left">
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
                    <div className="bg-blue-50 w-12 h-12 flex items-center justify-center rounded-full mb-6 text-primary">
                        <Activity className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Detection</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">AI-driven tracking monitors your household consumption versus generation to identify excess solar energy in real time.</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
                    <div className="bg-blue-50 w-12 h-12 flex items-center justify-center rounded-full mb-6 text-primary">
                        <ArrowLeftRight className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Dynamic Pricing</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">A fair floor-ceiling market model ensures you get optimal value for every unit shared, adjusted to local grid demand.</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
                    <div className="bg-blue-50 w-12 h-12 flex items-center justify-center rounded-full mb-6 text-primary">
                        <CreditCard className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Seamless Payments</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">Instant UPI-based settlements for every kilowatt shared. No monthly wait—your earnings are processed as they happen.</p>
                </div>
             </div>
         </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-20 py-12">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">
              <div>
                  <div className="flex items-center gap-2 mb-4">
                      <Zap className="w-5 h-5 text-primary" fill="currentColor" />
                      <span className="font-bold text-lg text-gray-900">EchoGrid</span>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">Leading the transition to decentralized, peer-to-peer energy sharing for a sustainable and community-powered future.</p>
              </div>
              <div>
                 <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
                 <ul className="space-y-2 text-sm text-gray-500">
                     <li>How it Works</li>
                     <li>Pricing</li>
                     <li>Hardware Setup</li>
                 </ul>
              </div>
              <div>
                 <h4 className="font-semibold text-gray-900 mb-4">Resources</h4>
                 <ul className="space-y-2 text-sm text-gray-500">
                     <li>Help Center</li>
                     <li>Community</li>
                     <li>Developer API</li>
                 </ul>
              </div>
              <div>
                 <h4 className="font-semibold text-gray-900 mb-4">Legal</h4>
                 <ul className="space-y-2 text-sm text-gray-500">
                     <li>Privacy Policy</li>
                     <li>Terms of Service</li>
                 </ul>
              </div>
          </div>
          <div className="max-w-6xl mx-auto px-6 mt-12 pt-8 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
              <p>&copy; 2024 EchoGrid Energy Systems Inc. All rights reserved.</p>
              <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> System Status: Operational
              </div>
          </div>
      </footer>
    </div>
  );
}`,

    'client/src/pages/Dashboard.jsx': `import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Zap, Sun, Battery, Activity } from 'lucide-react';

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [meter, setMeter] = useState({ generatedKWh: 0, consumedKWh: 0 });
  const [price, setPrice] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const mRes = await axios.get('http://localhost:5000/meter/live');
        if (mRes.data.success && mRes.data.data) setMeter(mRes.data.data);
        const pRes = await axios.get('http://localhost:5000/price/current');
        if (pRes.data.success) setPrice(pRes.data.data.price);
      } catch (err) { console.error(err); }
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const netEnergy = (meter.generatedKWh - meter.consumedKWh).toFixed(2);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
         <div>
             <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}</h1>
             <p className="text-gray-500 text-sm mt-1">Here is your energy summary for today.</p>
         </div>
         <div className="bg-white border border-gray-200 px-4 py-2 rounded-lg flex flex-col items-end">
             <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Current Grid Rate</span>
             <span className="text-xl font-bold text-primary">$\${price} <span className="text-sm font-normal text-gray-500">/kWh</span></span>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
         <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">
             <div className="flex items-center gap-3 mb-4">
                 <div className="bg-blue-50 p-2 rounded-lg text-primary"><Sun className="w-5 h-5"/></div>
                 <h3 className="text-sm font-semibold text-gray-600">Solar Generation</h3>
             </div>
             <div>
                 <p className="text-3xl font-extrabold text-gray-900">{meter.generatedKWh} <span className="text-sm text-gray-500 font-medium">kWh</span></p>
                 <p className="text-xs text-green-600 mt-2 flex items-center gap-1"><Zap className="w-3 h-3"/> Active Input</p>
             </div>
         </div>
         <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">
             <div className="flex items-center gap-3 mb-4">
                 <div className="bg-orange-50 p-2 rounded-lg text-orange-600"><Activity className="w-5 h-5"/></div>
                 <h3 className="text-sm font-semibold text-gray-600">Home Consumption</h3>
             </div>
             <div>
                 <p className="text-3xl font-extrabold text-gray-900">{meter.consumedKWh} <span className="text-sm text-gray-500 font-medium">kWh</span></p>
             </div>
         </div>
         <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">
             <div className="flex items-center gap-3 mb-4">
                 <div className="bg-green-50 p-2 rounded-lg text-green-600"><Battery className="w-5 h-5"/></div>
                 <h3 className="text-sm font-semibold text-gray-600">Net Energy</h3>
             </div>
             <div>
                 <p className={\`text-3xl font-extrabold \${netEnergy > 0 ? 'text-green-600' : 'text-orange-600'}\`}>{netEnergy} <span className="text-sm font-medium">kWh</span></p>
                 <p className="text-xs text-gray-500 mt-2">{netEnergy > 0 ? 'Available to sell' : 'Drawing from grid'}</p>
             </div>
         </div>
         <div className="bg-primary p-5 rounded-2xl shadow-lg shadow-primary/30 flex flex-col justify-between text-white">
             <div className="flex items-center gap-3 mb-4">
                 <div className="bg-black/10 p-2 rounded-lg"><Zap className="w-5 h-5 text-white" fill="white" /></div>
                 <h3 className="text-sm font-semibold text-white/90">Estimated Earnings</h3>
             </div>
             <div>
                 <p className="text-3xl font-extrabold">$\${netEnergy > 0 ? (netEnergy * price).toFixed(2) : '0.00'}</p>
                 <p className="text-xs text-white/70 mt-2">Based on current market rate</p>
             </div>
         </div>
      </div>
      
      <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center mt-12">
          <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Activity className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Your System is Online</h2>
          <p className="text-gray-500 mt-2">EchoGrid is constantly monitoring your energy flow and optimizing trades.</p>
      </div>
    </div>
  );
}`
};

for (const [filepath, content] of Object.entries(files)) {
    const fullPath = path.join(__dirname, filepath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content);
}
console.log('Setup Part 1 complete');
