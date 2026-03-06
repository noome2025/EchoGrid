import { Download, Plus, Filter } from 'lucide-react';
import StatCard from './StatCard';
import TransactionTable from './TransactionTable';
import { formatINR } from '../../utils/currencyFormatter';

export default function Transactions({ transactions }) {
    return (
        <div className="max-w-[1100px] mx-auto w-full pt-2">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-extrabold text-[#0f172a] tracking-tight">Transaction History</h1>
                    <p className="text-[14px] text-[#64748b] mt-1.5 font-medium">Manage and track your energy trading activity.</p>
                </div>
                <div className="flex gap-3">
                    <button className="bg-white border border-[#e2e8f0] text-[#334155] font-bold px-4 py-2.5 rounded-xl hover:bg-[#f8fafc] transition flex items-center gap-2 text-[13px] shadow-sm"><Download className="w-4 h-4" strokeWidth={2.5} /> Download Report</button>
                    <button className="bg-[#0d59f2] hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-xl transition flex items-center gap-2 text-[13px] shadow-md shadow-blue-500/20"><Plus className="w-4 h-4" strokeWidth={3} /> New Trade</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <StatCard
                    title="Total Sold this Month"
                    value="1,420"
                    unit="kWh"
                    growth="+12%"
                    icon="Tag"
                    iconClass="text-[#0d59f2]"
                    bgClass="bg-[#eff6ff]"
                />
                <StatCard
                    title="Total Earned"
                    value={formatINR(1240.50)}
                    unit=""
                    growth="+8.4%"
                    icon="DollarSign"
                    iconClass="text-green-600"
                    bgClass="bg-green-50"
                />
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] mb-6 flex gap-4 items-end shadow-sm">
                <div className="flex-1">
                    <label className="text-[10px] font-extrabold text-[#64748b] uppercase tracking-[0.1em] mb-2 block">Date Range</label>
                    <select className="w-full bg-[#f8fafc] border border-[#e2e8f0] text-[#0f172a] font-semibold text-[13px] rounded-xl py-2.5 px-4 outline-none focus:ring-2 focus:ring-[#0d59f2]/20"><option>Last 30 Days</option></select>
                </div>
                <div className="flex-1">
                    <label className="text-[10px] font-extrabold text-[#64748b] uppercase tracking-[0.1em] mb-2 block">Transaction Type</label>
                    <select className="w-full bg-[#f8fafc] border border-[#e2e8f0] text-[#0f172a] font-semibold text-[13px] rounded-xl py-2.5 px-4 outline-none focus:ring-2 focus:ring-[#0d59f2]/20"><option>All Types</option></select>
                </div>
                <div className="flex-1">
                    <label className="text-[10px] font-extrabold text-[#64748b] uppercase tracking-[0.1em] mb-2 block">Status</label>
                    <select className="w-full bg-[#f8fafc] border border-[#e2e8f0] text-[#0f172a] font-semibold text-[13px] rounded-xl py-2.5 px-4 outline-none focus:ring-2 focus:ring-[#0d59f2]/20"><option>All Statuses</option></select>
                </div>
                <button className="bg-[#f1f5f9] text-[#334155] font-bold px-6 py-2.5 rounded-xl hover:bg-[#e2e8f0] transition flex items-center gap-2 text-[13px] h-[44px]"><Filter className="w-4 h-4" /> Clear All Filters</button>
            </div>

            <TransactionTable transactions={transactions} />
        </div>
    );
}
