import { LayoutGrid, Globe, Users, Activity } from 'lucide-react';
import { formatINRWithLabel } from '../../utils/currencyFormatter';

export default function GridStatus() {
    return (
        <div className="max-w-[1100px] mx-auto w-full pt-2 pb-16">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-extrabold text-[#0f172a] tracking-tight">Community Grid Status</h1>
                    <p className="text-[14px] text-[#64748b] mt-1.5 font-medium">Live health and metrics for the local microgrid.</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-xl border border-green-200 font-bold text-[13px] shadow-sm">
                    <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
                    Grid Stable
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-3xl border border-[#e2e8f0] shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#0d59f2] mb-4">
                        <Globe className="w-5 h-5" />
                    </div>
                    <p className="text-[#64748b] text-[12px] font-extrabold uppercase tracking-wider mb-1">Local Network</p>
                    <p className="text-2xl font-black text-[#0f172a]">Westside District</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-[#e2e8f0] shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500 mb-4">
                        <Users className="w-5 h-5" />
                    </div>
                    <p className="text-[#64748b] text-[12px] font-extrabold uppercase tracking-wider mb-1">Active Members</p>
                    <p className="text-2xl font-black text-[#0f172a]">1,420</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-[#e2e8f0] shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 mb-4">
                        <Activity className="w-5 h-5" />
                    </div>
                    <p className="text-[#64748b] text-[12px] font-extrabold uppercase tracking-wider mb-1">Current Demand</p>
                    <p className="text-2xl font-black text-[#0f172a]">High <span className="text-sm font-bold text-orange-500 ml-1">(+14%)</span></p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-[#e2e8f0] shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 mb-4">
                        <LayoutGrid className="w-5 h-5" />
                    </div>
                    <p className="text-[#64748b] text-[12px] font-extrabold uppercase tracking-wider mb-1">P2P Capacity</p>
                    <p className="text-2xl font-black text-[#0f172a]">85.4 MWh</p>
                </div>
            </div>

            <div className="bg-white rounded-3xl border border-[#e2e8f0] shadow-sm overflow-hidden mb-8 h-[400px] relative">
                {/* Simulated Map Area */}
                <div className="absolute inset-0 bg-[#f8fafc] overflow-hidden">
                    {/* Map background pattern */}
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

                    {/* Map nodes */}
                    <div className="absolute top-[30%] left-[20%] w-4 h-4 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)] animate-pulse"></div>
                    <div className="absolute top-[50%] left-[45%] w-5 h-5 rounded-full bg-[#0d59f2] shadow-[0_0_20px_rgba(13,89,242,0.6)] animate-pulse"></div>
                    <div className="absolute top-[20%] left-[60%] w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]"></div>
                    <div className="absolute top-[70%] left-[30%] w-6 h-6 rounded-full bg-orange-400 shadow-[0_0_20px_rgba(251,146,60,0.6)]"></div>
                    <div className="absolute top-[65%] left-[75%] w-4 h-4 rounded-full bg-[#0d59f2] shadow-[0_0_15px_rgba(13,89,242,0.6)] animate-pulse"></div>

                    {/* Connections */}
                    <svg className="absolute inset-0 w-full h-full opacity-30">
                        <line x1="20%" y1="30%" x2="45%" y2="50%" stroke="#0d59f2" strokeWidth="2" strokeDasharray="4 4" />
                        <line x1="60%" y1="20%" x2="45%" y2="50%" stroke="#22c55e" strokeWidth="2" strokeDasharray="4 4" />
                        <line x1="30%" y1="70%" x2="45%" y2="50%" stroke="#fb923c" strokeWidth="2" strokeDasharray="4 4" />
                        <line x1="75%" y1="65%" x2="45%" y2="50%" stroke="#0d59f2" strokeWidth="2" strokeDasharray="4 4" />
                    </svg>
                </div>

                {/* Map Overlay Stats */}
                <div className="absolute inset-0 p-6 pointer-events-none flex flex-col justify-end">
                    <div className="bg-white/90 backdrop-blur-md border border-white p-5 rounded-2xl shadow-lg max-w-sm pointer-events-auto">
                        <h3 className="font-extrabold text-[#0f172a] mb-4 text-[15px]">Live Pricing Map</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#0d59f2]"></span> Production Hub</span>
                                <span className="font-bold text-[#64748b]">{formatINRWithLabel(-0.08, '/kWh')}</span>
                            </div>
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-orange-400"></span> High Demand Zone</span>
                                <span className="font-bold text-[#0f172a] text-orange-600">{formatINRWithLabel(0.15, '/kWh')}</span>
                            </div>
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-green-500"></span> Balanced Provider</span>
                                <span className="font-bold text-[#64748b]">Market Average</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
