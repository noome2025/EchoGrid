import { formatINRWithLabel } from '../../utils/currencyFormatter';
import PriceMeter from './PriceMeter';
import { Activity, Zap, ArrowLeftRight } from 'lucide-react';

export default function MarketStats({ priceData, totalAvailable, totalTrades, demandLevel }) {
    // Use mock data if priceData is not provided
    const pData = priceData || { finalPrice: 4.5, floorPrice: 3.0, ceilingPrice: 6.0 };
    const dLevel = demandLevel || 'Moderate';
    let demandColor = 'text-green-600 bg-green-50';
    if (dLevel === 'High' || dLevel === 'Peak') demandColor = 'text-orange-600 bg-orange-50';
    if (dLevel === 'Low') demandColor = 'text-blue-600 bg-blue-50';

    return (
        <div className="bg-white rounded-3xl border border-[#e2e8f0] p-6 mb-8 flex flex-col md:flex-row shadow-sm gap-6">

            <div className="flex-1 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#f1f5f9] pb-6 md:pb-0 md:pr-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <p className="text-[#94a3b8] text-[10px] font-extrabold uppercase tracking-[0.15em] mb-1">Current Dynamic Price</p>
                        <h2 className="text-[36px] font-black text-[#0f172a] leading-none tracking-tight">
                            {formatINRWithLabel(pData.finalPrice, '/kWh')}{' '}
                        </h2>
                    </div>
                    <div className={`px-3 py-1.5 rounded-lg text-[11px] font-extrabold uppercase tracking-wide ${demandColor}`}>
                        Demand: {dLevel}
                    </div>
                </div>
                <PriceMeter
                    floorPrice={pData.floorPrice}
                    currentPrice={pData.finalPrice}
                    ceilingPrice={pData.ceilingPrice}
                />
            </div>

            <div className="flex-1 grid grid-cols-2 gap-4">
                <div className="bg-[#f8fafc] rounded-2xl p-5 border border-[#f1f5f9] flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-[#0d59f2] shrink-0">
                        <Zap className="w-5 h-5" strokeWidth={2.5} />
                    </div>
                    <div>
                        <p className="text-[#64748b] text-[11px] font-extrabold uppercase tracking-wider mb-0.5">Total Available</p>
                        <p className="text-[20px] font-black text-[#0f172a]">{totalAvailable?.toFixed(1) || '142.5'} <span className="text-sm">kWh</span></p>
                    </div>
                </div>

                <div className="bg-[#f8fafc] rounded-2xl p-5 border border-[#f1f5f9] flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-500 shrink-0">
                        <ArrowLeftRight className="w-5 h-5" strokeWidth={2.5} />
                    </div>
                    <div>
                        <p className="text-[#64748b] text-[11px] font-extrabold uppercase tracking-wider mb-0.5">Trades Today</p>
                        <p className="text-[20px] font-black text-[#0f172a]">{totalTrades || '1,420'}</p>
                    </div>
                </div>
            </div>

        </div>
    );
}
