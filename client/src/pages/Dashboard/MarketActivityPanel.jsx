import ActiveListingCard from './ActiveListingCard';
import { Info } from 'lucide-react';

export default function MarketActivityPanel({ transactions }) {
  const mockTrades = [
    { name: 'Neighbor #402', initials: 'N4', energy: '0.8', rate: '+$0.12', type: 'LIVE TRANSFER', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704a' },
    { name: 'Smith Residence', initials: 'SR', energy: '0.5', rate: '+$0.10', type: 'SCHEDULED', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop' },
    { name: 'Community Hub', initials: 'CH', energy: '0.5', rate: '+$0.09', type: 'LIVE TRANSFER', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  ];

  return (
    <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] h-[440px] flex flex-col hover:shadow-md transition duration-300">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-gray-900 tracking-tight">Active Trades</h2>
        <button className="text-[13px] font-bold text-[#0d59f2] hover:underline">View All</button>
      </div>
      
      <div className="flex-1 flex flex-col gap-4">
        {mockTrades.map((t, i) => (
          <div key={i} className="border border-gray-100/60 rounded-2xl p-3.5 hover:bg-gray-50/50 transition">
            <ActiveListingCard {...t} />
          </div>
        ))}
      </div>

      <div className="mt-4 bg-[#f0f5ff] border border-[#e0e7ff] rounded-2xl p-4 flex gap-3.5 items-start">
        <div className="bg-[#0d59f2] text-white p-1 rounded-full shrink-0 mt-0.5"><Info className="w-3.5 h-3.5" strokeWidth={3} /></div>
        <div>
          <h4 className="text-[11px] font-extrabold text-[#0d59f2] uppercase tracking-[0.08em] mb-1">Market Tip</h4>
          <p className="text-[12px] text-gray-700 leading-relaxed font-medium">Prices are up 15% in your area. Consider increasing your selling threshold.</p>
        </div>
      </div>
    </div>
  );
}