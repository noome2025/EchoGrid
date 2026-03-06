import { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown, Zap, TrendingUp, Calendar, Clock, Wind, Sun, Battery } from 'lucide-react';
import { formatINR } from '../../utils/currencyFormatter';

export default function LiveGeneration() {
    const [generationData, setGenerationData] = useState({
        currentGeneration: 4.2,
        todayTotal: 145.5,
        monthlyTotal: 4250,
        peakHour: 13,
        avgGeneration: 3.8,
        efficiency: 94.5,
    });

    const [historyData] = useState([
        { time: '06:00', generation: 0.1, temp: 15, humidity: 65, windSpeed: 2 },
        { time: '07:00', generation: 0.8, temp: 18, humidity: 60, windSpeed: 3 },
        { time: '08:00', generation: 1.8, temp: 22, humidity: 55, windSpeed: 4 },
        { time: '09:00', generation: 2.5, temp: 25, humidity: 50, windSpeed: 5 },
        { time: '10:00', generation: 3.2, temp: 28, humidity: 48, windSpeed: 4 },
        { time: '11:00', generation: 3.8, temp: 30, humidity: 45, windSpeed: 3 },
        { time: '12:00', generation: 4.2, temp: 32, humidity: 42, windSpeed: 2 },
        { time: '13:00', generation: 4.5, temp: 33, humidity: 40, windSpeed: 2 },
        { time: '14:00', generation: 4.1, temp: 32, humidity: 42, windSpeed: 3 },
        { time: '15:00', generation: 3.6, temp: 30, humidity: 45, windSpeed: 4 },
        { time: '16:00', generation: 2.9, temp: 28, humidity: 48, windSpeed: 5 },
        { time: '17:00', generation: 2.0, temp: 25, humidity: 50, windSpeed: 4 },
        { time: '18:00', generation: 0.9, temp: 22, humidity: 55, windSpeed: 3 },
        { time: '19:00', generation: 0.2, temp: 18, humidity: 60, windSpeed: 2 },
    ]);

    const [dailyStats] = useState([
        { date: 'Today', generated: 145.5, consumed: 89.2, sold: 56.3, earned: formatINR(281.5) },
        { date: 'Yesterday', generated: 138.2, consumed: 92.1, sold: 46.1, earned: formatINR(230.5) },
        { date: 'Last 7 Days', generated: 952.8, consumed: 625.3, sold: 327.5, earned: formatINR(1637.5) },
        { date: 'This Month', generated: 4250, consumed: 2890, sold: 1360, earned: formatINR(6800) },
    ]);

    return (
        <div className="max-w-full pt-4 pb-12 px-8">
            <div className="mb-10 text-sm text-[#64748b] font-bold">
                Dashboard <span className="mx-2 text-[#cbd5e1] font-normal">&rsaquo;</span> <span className="text-[#0f172a]">Live Generation</span>
            </div>

            <div className="mb-10">
                <h1 className="text-4xl font-extrabold text-[#0f172a] tracking-tight mb-2">Live Energy Generation</h1>
                <p className="text-[16px] text-[#64748b] font-medium">Monitor your solar panel output and energy statistics in real-time</p>
            </div>

            {/* Live Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {/* Current Generation */}
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl border border-yellow-100 p-8 shadow-lg shadow-yellow-500/10">
                    <div className="flex items-start justify-between mb-4">
                        <div className="bg-white p-3 rounded-xl border-2 border-yellow-100">
                            <Sun className="w-6 h-6 text-yellow-500" strokeWidth={2.5} />
                        </div>
                        <span className="text-[12px] font-extrabold text-yellow-700 bg-yellow-100 px-3 py-1.5 rounded-full">LIVE</span>
                    </div>
                    <p className="text-[13px] font-bold text-[#64748b] uppercase tracking-wider mb-2">Current Generation</p>
                    <h3 className="text-[42px] font-black text-yellow-600 mb-2 leading-tight">{generationData.currentGeneration} <span className="text-[24px] font-bold">kW</span></h3>
                    <p className="text-[12px] font-semibold text-yellow-700 flex items-center gap-1">↑ +0.3 kW from last hour</p>
                </div>

                {/* Today's Total */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl border border-green-100 p-8 shadow-lg shadow-green-500/10">
                    <div className="flex items-start justify-between mb-4">
                        <div className="bg-white p-3 rounded-xl border-2 border-green-100">
                            <Zap className="w-6 h-6 text-green-600" strokeWidth={2.5} fill="currentColor" />
                        </div>
                        <span className="text-[12px] font-extrabold text-green-700 bg-green-100 px-3 py-1.5 rounded-full">TODAY</span>
                    </div>
                    <p className="text-[13px] font-bold text-[#64748b] uppercase tracking-wider mb-2">Total Generated</p>
                    <h3 className="text-[42px] font-black text-green-600 mb-2 leading-tight">{generationData.todayTotal} <span className="text-[24px] font-bold">kWh</span></h3>
                    <p className="text-[12px] font-semibold text-green-700">Peak hour: {generationData.peakHour}:00</p>
                </div>

                {/* Monthly Total */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl border border-blue-100 p-8 shadow-lg shadow-blue-500/10">
                    <div className="flex items-start justify-between mb-4">
                        <div className="bg-white p-3 rounded-xl border-2 border-blue-100">
                            <TrendingUp className="w-6 h-6 text-blue-600" strokeWidth={2.5} />
                        </div>
                        <span className="text-[12px] font-extrabold text-blue-700 bg-blue-100 px-3 py-1.5 rounded-full">MONTH</span>
                    </div>
                    <p className="text-[13px] font-bold text-[#64748b] uppercase tracking-wider mb-2">Total Generation</p>
                    <h3 className="text-[42px] font-black text-blue-600 mb-2 leading-tight">{generationData.monthlyTotal} <span className="text-[24px] font-bold">kWh</span></h3>
                    <p className="text-[12px] font-semibold text-blue-700">Avg daily: {(generationData.monthlyTotal / 30).toFixed(1)} kWh</p>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
                {[
                    { label: 'Average Generation', value: generationData.avgGeneration, unit: 'kW', icon: Wind, color: 'blue' },
                    { label: 'System Efficiency', value: generationData.efficiency, unit: '%', icon: Battery, color: 'green' },
                    { label: 'Peak Output Time', value: `${generationData.peakHour}:00`, unit: 'hours', icon: Clock, color: 'orange' },
                    { label: 'Weather Impact', value: '94', unit: '%', icon: Sun, color: 'yellow' },
                ].map((metric, idx) => (
                    <div key={idx} className={`bg-${metric.color}-50 border border-${metric.color}-100 rounded-2xl p-4`}>
                        <div className="flex items-start justify-between mb-3">
                            <div className={`bg-white p-2 rounded-lg border-2 border-${metric.color}-100`}>
                                <metric.icon className={`w-5 h-5 text-${metric.color}-600`} strokeWidth={2} />
                            </div>
                        </div>
                        <p className={`text-[12px] font-bold text-${metric.color}-700 uppercase tracking-wider mb-1`}>{metric.label}</p>
                        <h4 className={`text-[24px] font-black text-${metric.color}-600`}>{metric.value} <span className="text-[13px] font-bold">{metric.unit}</span></h4>
                    </div>
                ))}
            </div>

            {/* Generation History Chart */}
            <div className="bg-white rounded-3xl border border-[#e2e8f0] p-8 shadow-sm mb-10">
                <h2 className="text-[20px] font-extrabold text-[#0f172a] mb-6 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#0d59f2]" />
                    Generation History (Today)
                </h2>

                {/* Simple Chart */}
                <div className="grid grid-cols-14 gap-1 mb-6 bg-[#f8fafc] p-6 rounded-2xl">
                    {historyData.map((data, idx) => {
                        const maxGen = Math.max(...historyData.map(h => h.generation));
                        const height = (data.generation / maxGen) * 200;
                        return (
                            <div key={idx} className="flex flex-col items-center">
                                <div className={`w-full bg-gradient-to-t from-[#0d59f2] to-[#3b82f6] rounded-t-lg transition-all`} style={{ height: `${height}px`, minHeight: '4px' }}></div>
                                <span className="text-[10px] font-bold text-[#64748b] mt-2 text-center">{data.time}</span>
                            </div>
                        );
                    })}
                </div>

                {/* Hourly Details */}
                <div className="overflow-x-auto">
                    <table className="w-full text-[13px]">
                        <thead>
                            <tr className="border-b border-[#e2e8f0]">
                                <th className="text-left py-3 px-4 font-bold text-[#64748b]">Time</th>
                                <th className="text-left py-3 px-4 font-bold text-[#64748b]">Generation (kW)</th>
                                <th className="text-left py-3 px-4 font-bold text-[#64748b]">Temperature (°C)</th>
                                <th className="text-left py-3 px-4 font-bold text-[#64748b]">Humidity (%)</th>
                                <th className="text-left py-3 px-4 font-bold text-[#64748b]">Wind Speed (m/s)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {historyData.map((data, idx) => (
                                <tr key={idx} className="border-b border-[#f1f5f9] hover:bg-[#f8fafc] transition">
                                    <td className="py-3 px-4 font-bold text-[#0f172a]">{data.time}</td>
                                    <td className="py-3 px-4">
                                        <div className="flex items-center gap-2">
                                            <div className="bg-green-50 px-3 py-1.5 rounded-lg border border-green-100">
                                                <span className="font-extrabold text-green-600">{data.generation}</span>
                                            </div>
                                            <ArrowUp className="w-4 h-4 text-green-500" />
                                        </div>
                                    </td>
                                    <td className="py-3 px-4 text-[#0f172a] font-semibold">{data.temp}°</td>
                                    <td className="py-3 px-4 text-[#0f172a] font-semibold">{data.humidity}%</td>
                                    <td className="py-3 px-4 text-[#0f172a] font-semibold">{data.windSpeed}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Daily Statistics */}
            <div className="bg-white rounded-3xl border border-[#e2e8f0] p-8 shadow-sm">
                <h2 className="text-[20px] font-extrabold text-[#0f172a] mb-6 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#0d59f2]" />
                    Energy Statistics
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {dailyStats.map((stat, idx) => (
                        <div key={idx} className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6">
                            <h3 className="font-extrabold text-[#0f172a] text-[15px] mb-4 pb-3 border-b border-blue-100">{stat.date}</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-[12px] font-bold text-[#64748b]">Generated</span>
                                    <span className="font-extrabold text-[#0d59f2]">{stat.generated} kWh</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[12px] font-bold text-[#64748b]">Consumed</span>
                                    <span className="font-extrabold text-green-600">{stat.consumed} kWh</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[12px] font-bold text-[#64748b]">Sold</span>
                                    <span className="font-extrabold text-orange-600">{stat.sold} kWh</span>
                                </div>
                                <div className="pt-3 border-t border-blue-100 flex justify-between items-center">
                                    <span className="text-[12px] font-bold text-[#64748b]">Earned</span>
                                    <span className="font-extrabold text-yellow-600">{stat.earned}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
