import { useEffect, useState } from 'react';
import apiClient from '../../utils/apiClient';
import { Zap, Tag, DollarSign, PiggyBank } from 'lucide-react';
import { formatINR } from '../../utils/currencyFormatter';
import TopHeader from './TopHeader';
import StatCard from './StatCard';
import EnergyChart from './EnergyChart';
import MarketActivityPanel from './MarketActivityPanel';

export default function Dashboard() {
  const [meter, setMeter] = useState({ generatedKWh: 4.2, consumedKWh: 2.4 });
  const [price, setPrice] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const mRes = await apiClient.get('/meter/live');
        if (mRes.data.success && mRes.data.data) {
          const gen = (mRes.data.data.generatedKWh * 2 + 2).toFixed(1);
          const con = (mRes.data.data.consumedKWh * 1.5 + 1).toFixed(1);
          setMeter({ generatedKWh: parseFloat(gen), consumedKWh: parseFloat(con) });
        }
        const pRes = await apiClient.get('/price/current');
        if (pRes.data.success) setPrice(pRes.data.data.price);
        const tRes = await apiClient.get('/transactions');
        setTransactions(Array.isArray(tRes.data) ? tRes.data.slice(0, 3) : []);
        setError(null);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data. Using default values.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading && !meter.generatedKWh) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0d59f2] mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  try {
    const currentOutput = parseFloat(meter.generatedKWh).toFixed(1);
    const excessEnergyNum = Math.max(0, meter.generatedKWh - meter.consumedKWh);
    const excessEnergy = excessEnergyNum.toFixed(1);
    
    // Calculate earnings with realistic INR pricing (₹4.50 per kWh)
    const pricePerKWh = 4.50;
    const dailyEarningsNum = excessEnergyNum * pricePerKWh;
    const dailyEarnings = dailyEarningsNum.toFixed(2);
    const totalSavings = 15; // Sample USD value

    return (
      <div className="max-w-[1100px] mx-auto w-full pt-2">
        <TopHeader />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
          <StatCard 
            title="Current Solar Output" 
            value={currentOutput} 
            unit="kW" 
            badgeText="+12%" 
            badgeClass="bg-green-100 text-green-700" 
            icon={Zap} 
            iconClass="text-yellow-500 fill-yellow-500" 
            iconBgClass="bg-yellow-50" 
          />
          <StatCard 
            title="Excess Energy" 
            value={excessEnergy} 
            unit="kW" 
            badgeText="Available" 
            badgeClass="bg-blue-100/60 text-[#0d59f2]" 
            icon={Tag} 
            iconClass="text-[#0d59f2] fill-[#0d59f2]" 
            iconBgClass="bg-[#f0f5ff]" 
          />
          <StatCard 
            title="Today's Earnings" 
            value={formatINR(dailyEarnings)} 
            unit="" 
            badgeText={`+${formatINR(0.0128)}/hr`}
            badgeClass="bg-green-50 text-green-600 font-bold" 
            icon={DollarSign} 
            iconClass="text-green-500" 
            iconBgClass="bg-green-50" 
          />
          <StatCard 
            title="Total Savings" 
            value={formatINR(totalSavings)} 
            unit="" 
            badgeText="Lifetime" 
            badgeClass="text-gray-400 bg-transparent px-0" 
            icon={PiggyBank} 
            iconClass="text-[#0d59f2] fill-[#0d59f2]" 
            iconBgClass="bg-[#f0f5ff]" 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
          <div className="lg:col-span-2">
            <EnergyChart />
          </div>
          <div className="lg:col-span-1">
            <MarketActivityPanel transactions={transactions} />
          </div>
        </div>

        {/* Automate Banner */}
        <div className="bg-[#121c2d] rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between shadow-[0_10px_30px_rgba(13,89,242,0.15)] mt-2">
          <div className="max-w-xl">
            <h3 className="text-xl font-bold text-white mb-2 tracking-wide">Automate your earnings</h3>
            <p className="text-[14px] text-gray-400 font-medium leading-relaxed">
              Our smart algorithm sells your excess energy when market prices are highest. You've earned an extra {formatINR(50.64)} this month using AI-optimization.
            </p>
          </div>
          <button className="mt-6 md:mt-0 bg-[#0d59f2] hover:bg-blue-600 text-white font-bold px-8 py-3.5 rounded-full transition shadow-lg shadow-blue-500/30 text-[14px] tracking-wide shrink-0">
            Optimize Sharing
          </button>
        </div>
      </div>
    );
  } catch (err) {
    console.error('Error rendering dashboard:', err);
    return (
      <div className="max-w-[1100px] mx-auto w-full pt-2">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
          <p className="text-yellow-800 font-semibold mb-2">Dashboard is loading</p>
          <p className="text-yellow-700 text-sm">If this persists, please refresh the page</p>
          <details className="mt-4 text-left bg-white p-4 rounded border border-yellow-300">
            <summary className="cursor-pointer font-medium text-yellow-900">Error Details</summary>
            <pre className="mt-2 text-xs text-yellow-800 overflow-auto">{err.message}</pre>
          </details>
        </div>
      </div>
    );
  }
}