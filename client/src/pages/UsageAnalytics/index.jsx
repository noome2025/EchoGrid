import { BarChart2, Battery, Zap, Activity, TrendingUp } from 'lucide-react';
import StatCard from '../Transactions/StatCard';

export default function UsageAnalytics() {
    return (
        <div className="max-w-[1100px] mx-auto w-full pt-2 pb-16">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-extrabold text-[#0f172a] tracking-tight">Usage Analytics</h1>
                    <p className="text-[14px] text-[#64748b] mt-1.5 font-medium">Deep dive into your energy generation and consumption trends.</p>
                </div>
                <div className="flex gap-3">
                    <select className="bg-white border border-[#e2e8f0] text-[#0f172a] font-bold px-4 py-2.5 rounded-xl hover:bg-[#f8fafc] transition shadow-sm outline-none text-[13px] focus:ring-2 focus:ring-[#0d59f2]/20">
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                        <option>This Year</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard
                    title="Total Generated"
                    value="342.5"
                    unit="kWh"
                    growth="+15%"
                    icon="Zap"
                    iconClass="text-yellow-500 fill-yellow-500"
                    bgClass="bg-yellow-50"
                />
                <StatCard
                    title="Total Consumed"
                    value="210.8"
                    unit="kWh"
                    growth="-5%"
                    icon="Activity"
                    iconClass="text-[#64748b]"
                    bgClass="bg-[#f1f5f9]"
                />
                <StatCard
                    title="Net Energy Exported"
                    value="131.7"
                    unit="kWh"
                    growth="+28%"
                    icon="TrendingUp"
                    iconClass="text-green-600"
                    bgClass="bg-green-50"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2 bg-white p-7 rounded-3xl border border-[#e2e8f0] shadow-sm flex flex-col h-[400px]">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-extrabold text-[#0f172a] tracking-tight">Weekly Energy Profile</h2>
                    </div>
                    <div className="flex-1 relative w-full flex items-end gap-2 px-4 pb-8">
                        {/* Simulated Bar Chart */}
                        {[40, 60, 45, 80, 50, 70, 90].map((gen, i) => {
                            const con = gen * 0.6;
                            return (
                                <div key={i} className="flex-1 flex flex-col justify-end items-center gap-1 group h-full">
                                    <div className="w-full flex gap-1 justify-center items-end h-[240px]">
                                        <div className="w-[30%] bg-gray-200 rounded-t-md transition-all group-hover:bg-gray-300" style={{ height: `${con}%` }}></div>
                                        <div className="w-[30%] bg-[#0d59f2] rounded-t-md relative transition-all group-hover:bg-blue-600" style={{ height: `${gen}%` }}>
                                            {i === 3 && (
                                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg whitespace-nowrap">Peak: {gen}kWh</div>
                                            )}
                                        </div>
                                    </div>
                                    <span className="text-[11px] font-bold text-[#94a3b8] mt-2">
                                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                                    </span>
                                </div>
                            );
                        })}
                        <div className="absolute left-0 bottom-8 h-[240px] flex flex-col justify-between text-[10px] font-bold text-[#cbd5e1] -translate-x-2">
                            <span>100</span>
                            <span>50</span>
                            <span>0</span>
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-6 mt-auto">
                        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-[#0d59f2]"></span><span className="text-[12px] font-bold text-[#64748b]">Generated</span></div>
                        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-gray-200"></span><span className="text-[12px] font-bold text-[#64748b]">Consumed</span></div>
                    </div>
                </div>

                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-7 rounded-3xl border border-[#e2e8f0] shadow-sm">
                        <h2 className="text-lg font-extrabold text-[#0f172a] mb-6 tracking-tight flex items-center gap-2">
                            <Battery className="w-5 h-5 text-[#0d59f2]" /> Storage Health
                        </h2>
                        <div className="relative w-32 h-32 mx-auto mb-4">
                            <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f5f9" strokeWidth="3" />
                                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="92, 100" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-3xl font-black text-[#0f172a] tracking-tighter">92<span className="text-lg">%</span></span>
                            </div>
                        </div>
                        <p className="text-center text-[13px] text-[#64748b] font-medium">Battery retention is excellent. Estimated lifespan: 8+ years.</p>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-500 to-blue-600 p-7 rounded-3xl shadow-md text-white">
                        <h3 className="text-lg font-bold mb-2">Optimization Tip</h3>
                        <p className="text-blue-100 text-[13px] leading-relaxed mb-4">You export 60% of your energy during grid off-peak hours (10AM - 2PM). Consider storing this in your battery and exporting during the 6PM peak for 2.5x higher returns.</p>
                        <button className="bg-white/20 hover:bg-white/30 text-white text-[13px] font-bold py-2 px-4 rounded-xl transition w-full">Enable Smart Export</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
