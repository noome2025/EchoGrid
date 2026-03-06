import { ShieldCheck } from 'lucide-react';
import { formatINR } from '../../utils/currencyFormatter';
import { clampPrice } from '../../utils/pricingUtils';

export default function SellerCard({ listing, onBuy }) {
    const isSolar = listing.type === 'SOLAR';
    const clampedPrice = clampPrice(listing.pricePerUnit);

    return (
        <div className="bg-white p-7 rounded-3xl border border-[#e2e8f0] shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3.5">
                    <div className="relative shrink-0">
                        <img src={listing.avatar} alt="Seller" className="w-[48px] h-[48px] rounded-full object-cover border-2 border-white shadow-sm" />
                        <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div>
                        <h3 className="font-extrabold text-[#0f172a] text-[15px] flex items-center gap-1.5">
                            {listing.sellerId?.name}
                            <ShieldCheck className="w-[14px] h-[14px] text-[#0d59f2]" strokeWidth={3} />
                        </h3>
                        <p className="text-[12px] text-[#64748b] font-medium flex items-center gap-1 mt-0.5">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                            0.2 km away
                        </p>
                    </div>
                </div>
                <span className={"text-[9px] font-extrabold px-2.5 py-1.5 rounded-[8px] uppercase tracking-wider flex items-center gap-1 " + (isSolar ? "bg-green-100 text-green-700" : "bg-blue-100 text-[#0d59f2]")}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
                    {listing.type}
                </span>
            </div>

            <div className="flex items-end justify-between mb-6 pt-2">
                <div>
                    <p className="text-[10px] text-[#94a3b8] font-extrabold uppercase tracking-[0.1em] mb-1">Available</p>
                    <p className="text-[28px] font-black text-[#0d59f2] tracking-tight">{listing.energyAmount.toFixed(1)} <span className="text-[16px] font-bold">kWh</span></p>
                </div>
                <div className="text-right">
                    <p className="text-[10px] text-[#94a3b8] font-extrabold uppercase tracking-[0.1em] mb-1">Price</p>
                    <p className="text-[20px] font-extrabold text-[#0f172a]">{formatINR(clampedPrice)}<span className="text-[12px] font-bold text-[#64748b]">/kWh</span></p>
                </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#f1f5f9] pt-5 mt-auto">
                <p className="text-[13px] font-bold text-[#334155] flex items-center gap-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    {listing.rating || '4.9'} <span className="text-[#94a3b8] font-semibold ml-0.5">({listing.sales || 120} sales)</span>
                </p>
                <button onClick={() => onBuy(listing)} className="bg-[#0d59f2] hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-full text-[13px] transition shadow-md shadow-blue-500/20">
                    Buy Now
                </button>
            </div>
        </div>
    );
}
