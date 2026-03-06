import { X, ShieldCheck } from 'lucide-react';
import { useState, useEffect } from 'react';
import { formatINR } from '../../utils/currencyFormatter';
import { clampPrice } from '../../utils/pricingUtils';

export default function BuyModal({ isOpen, onClose, listing, onConfirm }) {
    const [amount, setAmount] = useState('');

    useEffect(() => {
        if (isOpen) setAmount('');
    }, [isOpen]);

    if (!isOpen || !listing) return null;

    const handleConfirm = () => {
        if (!amount || isNaN(amount) || parseFloat(amount) <= 0) return;
        onConfirm(parseFloat(amount));
    };

    const parsedAmount = parseFloat(amount) || 0;
    // Apply a 2% network fee calculation
    const clampedPrice = clampPrice(listing.pricePerUnit || listing.price || 4.50);
    const subtotal = parsedAmount * clampedPrice;
    const fee = subtotal * 0.02;
    const totalCost = subtotal + fee;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-auto">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
            <div className="bg-white w-full max-w-[480px] rounded-[32px] p-8 shadow-2xl relative z-10 border border-white mx-4 animate-in fade-in zoom-in-95 duration-200">

                <button onClick={onClose} className="absolute top-6 right-6 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-500 transition">
                    <X className="w-4 h-4" strokeWidth={3} />
                </button>

                <h2 className="text-[24px] font-black text-[#0f172a] tracking-tight mb-2">Buy Energy</h2>
                <p className="text-[13px] text-[#64748b] font-medium mb-6">
                    You are initiating a peer-to-peer transfer from <span className="font-bold text-[#0f172a]">{listing.sellerId?.name || 'Local Seller'}</span>.
                </p>

                <div className="bg-[#f8fafc] rounded-2xl p-5 border border-[#e2e8f0] mb-6 flex items-center gap-4">
                    <img src={listing.avatar || 'https://i.pravatar.cc/150'} alt="Avatar" className="w-[48px] h-[48px] rounded-full object-cover shadow-sm" />
                    <div>
                        <p className="text-[14px] font-extrabold text-[#0f172a] flex items-center gap-1">
                            {listing.sellerId?.name || 'Local Seller'}
                            <ShieldCheck className="w-3.5 h-3.5 text-[#0d59f2]" strokeWidth={3} />
                        </p>
                        <p className="text-[12px] text-[#64748b] font-medium mt-0.5">
                            Rate: <span className="font-bold text-[#0d59f2]">{formatINR(clampedPrice)}/kWh</span>
                        </p>
                    </div>
                    <div className="ml-auto text-right">
                        <p className="text-[10px] uppercase font-extrabold text-[#94a3b8] tracking-widest mb-0.5">Available</p>
                        <p className="text-[15px] font-black text-[#0f172a]">{listing.energyAmount?.toFixed(1) || '0.0'} <span className="text-[12px] font-bold">kWh</span></p>
                    </div>
                </div>

                <div className="mb-6">
                    <label className="block text-[11px] font-extrabold text-[#64748b] uppercase tracking-wider mb-2">Energy Amount (kWh)</label>
                    <div className="relative">
                        <input
                            type="number"
                            min="0.1"
                            max={listing.energyAmount}
                            step="0.1"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="w-full bg-white border-2 border-[#e2e8f0] rounded-xl py-4 px-5 focus:ring-4 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none text-[20px] font-black text-[#0f172a] transition shadow-sm placeholder-[#cbd5e1]"
                            placeholder="0.0"
                        />
                        <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[16px] font-bold text-[#94a3b8]">kWh</span>
                    </div>
                    {parsedAmount > (listing.energyAmount || 0) && (
                        <p className="text-red-500 text-[11px] font-bold mt-2">Amount exceeds available energy limit.</p>
                    )}
                </div>

                <div className="border-t border-[#f1f5f9] pt-5 space-y-3 mb-8">
                    <div className="flex justify-between items-center text-[13px] font-medium text-[#64748b]">
                        <span>Energy Cost</span>
                        <span className="font-bold text-[#0f172a]">{formatINR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between items-center text-[13px] font-medium text-[#64748b]">
                        <span>Network Fee (2%)</span>
                        <span className="font-bold text-[#0f172a]">₹{fee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                        <span className="text-[15px] font-extrabold text-[#0f172a]">Total Cost</span>
                        <span className="text-[28px] font-black text-[#0d59f2] leading-none">₹{totalCost.toFixed(2)}</span>
                    </div>
                </div>

                <button
                    onClick={handleConfirm}
                    disabled={!parsedAmount || parsedAmount > (listing.energyAmount || 0)}
                    className="w-full bg-[#0d59f2] hover:bg-blue-700 text-white font-extrabold py-4 rounded-xl shadow-xl shadow-blue-500/30 flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:shadow-none text-[15px] tracking-wide"
                >
                    Confirm Purchase <span>&rarr;</span>
                </button>
            </div>
        </div>
    );
}
