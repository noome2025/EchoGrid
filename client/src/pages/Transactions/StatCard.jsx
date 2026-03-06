import { Tag, DollarSign } from 'lucide-react';

export default function StatCard({ title, value, unit, growth, icon, iconClass, bgClass }) {
    const IconCmp = icon === 'Tag' ? Tag : DollarSign;

    return (
        <div className="bg-white p-7 rounded-3xl border border-[#e2e8f0] shadow-sm flex justify-between items-center hover:shadow-md transition duration-300">
            <div>
                <p className="text-[#64748b] text-[13px] font-semibold mb-2">{title}</p>
                <p className="text-[32px] font-extrabold text-[#0f172a] tracking-tight">{value} {unit && <span className="text-xl text-[#94a3b8] font-semibold">{unit}</span>}</p>
                <p className="text-[12px] text-green-600 font-bold mt-2 flex items-center gap-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                    {growth} <span className="text-[#94a3b8] font-medium ml-1">vs last month</span>
                </p>
            </div>
            <div className={`w-14 h-14 rounded-full flex items-center justify-center \${bgClass}`}>
            <IconCmp className={`w-6 h-6 \${iconClass}`} strokeWidth={2.5}/>
        </div>
    </div >
  );
}
