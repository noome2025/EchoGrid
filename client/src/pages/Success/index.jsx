import { useLocation, useNavigate } from 'react-router-dom';
import { Check, X, Leaf, Download } from 'lucide-react';

export default function Success() {
    const location = useLocation();
    const navigate = useNavigate();
    const { finalAmount, seller, amount } = location.state || { finalAmount: '20.78', seller: 'Sarah Jenkins', amount: '145.5' };

    return (
        <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center font-sans relative">
            {/* Top Header */}
            <div className="absolute top-0 w-full px-8 py-6 flex justify-between items-center bg-white border-b border-[#e2e8f0]">
                <div className="flex items-center gap-2">
                    <div className="bg-[#0d59f2] text-white p-1.5 rounded-md shadow-sm">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 22h20L12 2zm0 4l7.5 15h-15L12 6z" /></svg>
                    </div>
                    <span className="font-extrabold text-[#0f172a] text-[18px] tracking-tight">EchoGrid</span>
                </div>
                <button onClick={() => navigate('/dashboard')} className="w-10 h-10 bg-[#f1f5f9] rounded-full flex items-center justify-center text-[#64748b] hover:bg-[#e2e8f0] transition">
                    <X className="w-5 h-5" />
                </button>
            </div>

            <div className="w-full max-w-[540px] mt-24 px-4 mb-10">
                <div className="bg-white rounded-[32px] p-10 shadow-xl shadow-blue-500/5 text-center border border-[#e2e8f0]">
                    {/* Success Icon */}
                    <div className="w-24 h-24 mx-auto bg-blue-50 rounded-full flex items-center justify-center mb-6 relative">
                        <div className="w-16 h-16 bg-[#0d59f2] rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 relative z-10">
                            <Check className="w-8 h-8 text-white" strokeWidth={3} />
                        </div>
                        {/* Optional ring effect */}
                        <div className="absolute inset-0 rounded-full border-4 border-blue-100 animate-ping opacity-50"></div>
                    </div>

                    <h1 className="text-[28px] font-black text-[#0f172a] mb-3 tracking-tight">Payment Successful!</h1>
                    <p className="text-[#64748b] text-[15px] font-medium leading-relaxed mb-8 px-4">
                        Your transaction has been processed and your energy credits are now active.
                    </p>

                    {/* Energy Package Image Card */}
                    <div className="relative rounded-2xl overflow-hidden h-[160px] mb-6 shadow-sm">
                        <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80" alt="Solar Panels" className="absolute inset-0 w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent"></div>
                        <div className="absolute bottom-5 left-6 text-left">
                            <p className="text-white/80 text-[10px] font-extrabold uppercase tracking-[0.1em] mb-1">Energy Package</p>
                            <p className="text-white text-[20px] font-bold tracking-tight">{amount} kWh Solar Power</p>
                        </div>
                    </div>

                    <p className="text-[16px] font-medium text-[#334155] mb-8">
                        <span className="font-extrabold text-[#0d59f2]">{amount} kWh</span> shared from <span className="font-extrabold text-[#0f172a]">{seller}</span>
                    </p>

                    {/* Green Impact */}
                    <div className="bg-[#f0f9ff] border border-[#bae6fd] rounded-2xl p-5 flex items-center gap-5 text-left mb-8">
                        <div className="bg-white p-3 rounded-full shadow-sm text-[#0ea5e9]">
                            <Leaf className="w-5 h-5" strokeWidth={2.5} />
                        </div>
                        <div>
                            <p className="text-[#0369a1] text-[11px] font-bold uppercase tracking-wider mb-0.5">Your Green Impact</p>
                            <p className="text-[#0f172a] font-extrabold text-[18px]">58.2 kg CO2 Saved</p>
                        </div>
                    </div>

                    {/* Receipt Details */}
                    <div className="border-t border-[#f1f5f9] pt-6 pb-2 space-y-4 text-[13px] mb-8">
                        <div className="flex justify-between items-center">
                            <span className="text-[#64748b] font-medium">Transaction ID</span>
                            <span className="font-extrabold text-[#0f172a] uppercase tracking-wider">EG-9844-0122-PX</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-[#64748b] font-medium">Date & Time</span>
                            <span className="font-extrabold text-[#0f172a]">Oct 24, 2023 • 02:45 PM</span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-3">
                        <button onClick={() => navigate('/marketplace')} className="w-full bg-[#0d59f2] hover:bg-blue-700 text-white font-extrabold py-4 rounded-xl shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition text-[15px] tracking-wide">
                            Return to Marketplace <span>&rarr;</span>
                        </button>
                        <button className="w-full bg-[#f8fafc] hover:bg-[#f1f5f9] text-[#334155] font-extrabold py-4 rounded-xl transition text-[15px] tracking-wide border border-[#e2e8f0]">
                            View Transaction Details
                        </button>
                        <button className="w-full bg-[#f8fafc] hover:bg-[#f1f5f9] text-[#334155] font-extrabold py-4 rounded-xl transition text-[15px] tracking-wide border border-[#e2e8f0] flex items-center justify-center gap-2">
                            <Download className="w-4 h-4" strokeWidth={2.5} /> Download Receipt
                        </button>
                    </div>
                </div>

                {/* Bottom text */}
                <div className="mt-8 text-center text-[#94a3b8]">
                    <p className="text-[13px] font-medium mb-4">A receipt has been sent to your registered email address.</p>
                    <div className="flex items-center justify-center gap-6 text-[11px] font-bold">
                        <span className="hover:text-[#64748b] cursor-pointer transition">Help Center</span>
                        <span className="hover:text-[#64748b] cursor-pointer transition">Terms of Service</span>
                        <span className="hover:text-[#64748b] cursor-pointer transition">Sustainability Report</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
