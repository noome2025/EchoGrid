import { ShieldCheck } from 'lucide-react';
import EnergyBadge from './EnergyBadge';
import { formatINR } from '../../utils/currencyFormatter';
import { clampPrice } from '../../utils/pricingUtils';

export default function ListingCard({ listing, onBuy }) {
    const energyType = listing.type || 'SOLAR';
    const name = listing.sellerId?.name || 'Local Seller';
    const distance = listing.distance || '0.2 km';
    const price = clampPrice(listing.pricePerUnit || listing.price || 4.50);
    const rating = listing.rating || '4.9';
    const sales = listing.sales || 120;

    return (
        <div className="bg-white p-7 rounded-3xl border border-[#e2e8f0] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(13,89,242,0.08)] transition-all duration-300 flex flex-col justify-between group transform hover:-translate-y-1">
            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3.5">
                    <div className="relative shrink-0">
                        <img src={listing.avatar || 'https://i.pravatar.cc/150'} alt="Seller" className="w-[48px] h-[48px] rounded-full object-cover border-2 border-white shadow-sm" />
                        <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full shadow-sm"></div>
                    </div>
                    <div>
                        <h3 className="font-extrabold text-[#0f172a] text-[15px] flex items-center gap-1.5">
                            {name}
                            <ShieldCheck className="w-[14px] h-[14px] text-[#0d59f2]" strokeWidth={3} />
                        </h3>
                        <p className="text-[12px] text-[#64748b] font-medium flex items-center gap-1 mt-0.5">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                            {distance} away
                        </p>
                    </div>
                </div>
                <EnergyBadge type={energyType} />
            </div>

            <div className="flex items-end justify-between mb-6 bg-[#f8fafc] p-4 rounded-2xl border border-[#f1f5f9] group-hover:bg-blue-50/50 transition-colors">
                <div>
                    <p className="text-[10px] text-[#94a3b8] font-extrabold uppercase tracking-[0.1em] mb-1">Available</p>
                    <p className="text-[24px] font-black text-[#0d59f2] tracking-tight leading-none">{listing.energyAmount?.toFixed(1) || '0.0'} <span className="text-[14px] font-bold">kWh</span></p>
                </div>
                <div className="text-right">
                    <p className="text-[10px] text-[#94a3b8] font-extrabold uppercase tracking-[0.1em] mb-1">Price</p>
                    <p className="text-[18px] font-black text-[#0f172a] leading-none">{formatINR(price)}<span className="text-[11px] font-bold text-[#64748b] ml-0.5">/kWh</span></p>
                </div>
            </div>

            <div className="flex items-center justify-between mt-auto">
                <p className="text-[12px] font-bold text-[#475569] flex items-center gap-1 bg-[#f1f5f9] px-2.5 py-1.5 rounded-lg">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    {rating} <span className="text-[#94a3b8] font-semibold ml-0.5">({sales})</span>
                </p>
                <button onClick={() => onBuy(listing)} className="bg-[#0d59f2] hover:bg-blue-700 text-white font-extrabold px-6 py-2.5 rounded-xl text-[13px] transition shadow-md shadow-blue-500/20 active:scale-95">
                    Buy Energy
                </button>
            </div>
        </div>
    );
}
