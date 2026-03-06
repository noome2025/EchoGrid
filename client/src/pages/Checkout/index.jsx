import { useLocation, useNavigate } from 'react-router-dom';
import apiClient from '../../utils/apiClient';
import { useState } from 'react';
import { ShieldCheck, Leaf, Lock, QrCode, CreditCard, ChevronDown } from 'lucide-react';
import { formatINR } from '../../utils/currencyFormatter';
import { clampPrice } from '../../utils/pricingUtils';
import { RealisticQRCode } from '../../utils/qrCodeGenerator';

export default function Checkout() {
    const location = useLocation();
    const navigate = useNavigate();
    const listing = location.state?.listing || {
        _id: 'sample',
        sellerId: { name: 'Sarah Jenkins', upiId: 'sarah@okbank' },
        energyAmount: 145.5, pricePerUnit: 4.50, rating: 4.9, sales: 128, type: 'SOLAR', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704a'
    };

    // Mock producer payment methods
    const producerPaymentMethods = {
        '1': [
            {
                id: 'pm-001',
                type: 'upi',
                upiId: 'sarah@okbank',
                qrCode: 'https://i.pravatar.cc/150?u=qr001',
                isPrimary: true,
                createdAt: '2024-12-01'
            },
            {
                id: 'pm-002',
                type: 'bank',
                accountHolder: 'Sarah Jenkins',
                bankName: 'ICICI Bank',
                accountNumber: '****5678',
                ifscCode: 'ICIC0000001',
                isPrimary: false,
                createdAt: '2024-12-01'
            }
        ]
    };

    const [loading, setLoading] = useState(false);
    const [upi, setUpi] = useState('username@bankname');
    const [showAllMethods, setShowAllMethods] = useState(false);

    // Get producer's primary payment method
    const producerMethods = producerPaymentMethods['1'] || [];
    const primaryMethod = producerMethods.find(m => m.isPrimary) || producerMethods[0];

    const clampedPrice = clampPrice(listing.pricePerUnit);
    const totalCost = (listing.energyAmount * clampedPrice).toFixed(2);
    const fee = (totalCost * 0.02).toFixed(2);
    const finalAmount = (parseFloat(totalCost) + parseFloat(fee)).toFixed(2);

    const handlePayment = async () => {
        setLoading(true);
        try {
            if (listing._id && listing._id !== 'sample') {
                await apiClient.post('/buy', { listingId: listing._id });
            } else {
                await new Promise(resolve => setTimeout(resolve, 1500));
            }
            navigate('/success', { state: { finalAmount: formatINR(finalAmount), seller: listing.sellerId.name, amount: listing.energyAmount } });
        } catch (err) {
            alert('Payment failed');
            setLoading(false);
        }
    };

    return (
        <div className="max-w-[960px] mx-auto w-full pt-4 pb-12">
            <div className="mb-10 text-sm text-[#64748b] font-bold">
                Marketplace <span className="mx-2 text-[#cbd5e1] font-normal">&rsaquo;</span> <span className="text-[#0f172a]">Secure Checkout</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
                <div className="lg:col-span-3">
                    <h1 className="text-3xl font-extrabold text-[#0f172a] tracking-tight mb-2">Complete Your Purchase</h1>
                    <p className="text-[14px] text-[#64748b] mb-10 font-medium">Review your solar energy transaction details from {listing.sellerId.name}.</p>

                    <div className="bg-white p-6 rounded-3xl border border-[#e2e8f0] shadow-sm mb-6 flex items-center gap-4">
                        <img src={listing.avatar} alt="Profile" className="w-[56px] h-[56px] rounded-full object-cover" />
                        <div>
                            <h3 className="font-extrabold text-[#0f172a] text-[16px] flex items-center gap-1.5 leading-tight mb-1">
                                {listing.sellerId.name} <ShieldCheck className="w-4 h-4 text-[#0d59f2]" strokeWidth={3} />
                            </h3>
                            <p className="text-[13px] text-[#64748b] font-medium">Verified Solar Producer • 4.9 <span className="text-yellow-500">⭐</span> ({listing.sales} trades)</p>
                            <p className="text-[12px] font-bold text-[#0d59f2] mt-1.5 hover:underline cursor-pointer">View Energy Stats</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl border border-[#e2e8f0] shadow-sm overflow-hidden mb-6">
                        <div className="bg-[#f8fafc] border-b border-[#e2e8f0] px-7 py-5 font-extrabold text-[#0f172a] text-[15px] flex items-center gap-2.5">
                            <div className="bg-[#eff6ff] p-1.5 rounded-lg text-[#0d59f2]">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                            </div>
                            Order Summary
                        </div>
                        <div className="p-7 space-y-5">
                            <div className="flex justify-between items-center text-[14px]">
                                <span className="text-[#64748b] font-bold">Energy Amount</span>
                                <span className="font-extrabold text-[#0f172a]">{listing.energyAmount} kWh</span>
                            </div>
                            <div className="flex justify-between items-center text-[14px]">
                                <span className="text-[#64748b] font-bold">Rate per Unit</span>
                                <span className="font-extrabold text-[#0f172a]">{formatINR(clampedPrice)} / kWh</span>
                            </div>
                            <div className="flex justify-between items-center text-[14px]">
                                <span className="text-[#64748b] font-bold">Network Fee (2%)</span>
                                <span className="font-extrabold text-[#0f172a]">{formatINR(fee)}</span>
                            </div>
                            <div className="pt-6 border-t border-[#f1f5f9] flex justify-between items-end">
                                <span className="font-extrabold text-[#0f172a] text-[16px] mb-1">Total Cost</span>
                                <span className="text-[36px] font-black text-[#0d59f2] leading-none">{formatINR(finalAmount)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-green-50 border border-green-100 rounded-3xl p-7 flex gap-5 items-start">
                        <div className="bg-[#34d399] p-2.5 rounded-full flex-shrink-0 shadow-sm mt-0.5"><Leaf className="w-5 h-5 text-white" strokeWidth={2.5} /></div>
                        <div>
                            <h4 className="font-extrabold text-green-900 text-[14px] mb-1.5">Environmental Impact</h4>
                            <p className="text-green-800 text-[13px] leading-relaxed font-medium">By choosing peer-to-peer solar, you are preventing approximately <span className="font-extrabold">58.2 kg</span> of CO2 emissions with this single transaction.</p>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <div className="bg-white p-8 rounded-[32px] border border-[#e2e8f0] shadow-xl shadow-[#0f172a]/5 sticky top-24 space-y-8">
                        {/* Producer Payment Method Section */}
                        <div className="pb-6 border-b border-[#f1f5f9]">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="bg-[#eff6ff] p-2 rounded-lg text-[#0d59f2]">
                                    {primaryMethod?.type === 'upi' ? <QrCode className="w-4 h-4" /> : <CreditCard className="w-4 h-4" />}
                                </div>
                                <h3 className="text-[15px] font-extrabold text-[#0f172a]">Producer Payment Method</h3>
                            </div>
                            
                            {primaryMethod && (
                                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-5">
                                    {primaryMethod.type === 'upi' ? (
                                        <div className="space-y-3">
                                            <div>
                                                <p className="text-[12px] font-bold text-[#64748b] uppercase tracking-[0.05em] mb-1">UPI ID</p>
                                                <p className="text-[15px] font-extrabold text-[#0d59f2]">{primaryMethod.upiId}</p>
                                            </div>
                                            <div className="pt-3 border-t border-blue-200">
                                                <p className="text-[10px] font-bold text-[#64748b] uppercase tracking-[0.05em] mb-2">Payment QR Code</p>
                                                <div className="bg-white rounded-lg p-3 flex justify-center border border-blue-200">
                                                    <RealisticQRCode amount={parseFloat(finalAmount)} merchantName={listing.sellerId?.name} size={100} />
                                                </div>
                                                <p className="text-[10px] text-[#64748b] text-center mt-2 font-medium italic">Scan to send payment to {listing.sellerId.name}</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            <div>
                                                <p className="text-[12px] font-bold text-[#64748b] uppercase tracking-[0.05em] mb-1">Account Holder</p>
                                                <p className="text-[15px] font-extrabold text-[#0f172a]">{primaryMethod.accountHolder}</p>
                                            </div>
                                            <div className="grid grid-cols-2 gap-3 text-[12px]">
                                                <div>
                                                    <p className="font-bold text-[#64748b] uppercase tracking-[0.05em] mb-1">Bank</p>
                                                    <p className="font-bold text-[#0f172a]">{primaryMethod.bankName}</p>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-[#64748b] uppercase tracking-[0.05em] mb-1">IFSC</p>
                                                    <p className="font-bold text-[#0f172a]">{primaryMethod.ifscCode}</p>
                                                </div>
                                            </div>
                                            <div>
                                                <p className="text-[12px] font-bold text-[#64748b] uppercase tracking-[0.05em] mb-1">Account Number</p>
                                                <p className="text-[15px] font-extrabold text-[#0d59f2]">{primaryMethod.accountNumber}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {producerMethods.length > 1 && (
                                <button 
                                    onClick={() => setShowAllMethods(!showAllMethods)}
                                    className="mt-3 text-[12px] font-bold text-[#0d59f2] hover:text-blue-700 transition flex items-center gap-1.5"
                                >
                                    View all payment methods <ChevronDown className={`w-4 h-4 transition ${showAllMethods ? 'rotate-180' : ''}`} />
                                </button>
                            )}

                            {showAllMethods && producerMethods.length > 1 && (
                                <div className="mt-3 space-y-2 pt-3 border-t border-blue-200">
                                    {producerMethods.map((method, idx) => (
                                        <div key={method.id} className="bg-white rounded-lg p-3 border border-[#e2e8f0]">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[13px] font-bold text-[#0f172a]">
                                                    {method.type === 'upi' ? `UPI: ${method.upiId}` : `${method.bankName} - ${method.accountNumber}`}
                                                </span>
                                                {method.isPrimary && <span className="bg-[#0d59f2] text-white text-[10px] font-extrabold px-2 py-1 rounded-full">Primary</span>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <h2 className="text-[20px] font-extrabold text-[#0f172a] mb-2 tracking-tight">Your Payment</h2>
                        <p className="text-[13px] text-[#64748b] font-medium mb-8">Choose your preferred payment method</p>

                        <div className="flex bg-[#f1f5f9] p-1.5 rounded-xl mb-8">
                            <button className="flex-1 bg-white text-[#0d59f2] font-black shadow-sm py-2.5 rounded-lg text-[13px] tracking-wide">UPI</button>
                            <button className="flex-1 text-[#64748b] font-bold py-2.5 rounded-lg text-[13px] hover:text-[#0f172a] transition">Card</button>
                            <button className="flex-1 text-[#64748b] font-bold py-2.5 rounded-lg text-[13px] hover:text-[#0f172a] transition">Net Banking</button>
                        </div>

                        <div className="border border-[#e2e8f0] rounded-3xl p-8 mb-8 text-center flex flex-col items-center shadow-inner shadow-gray-50 bg-[#f8fafc]/50">
                            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 w-[160px] h-[160px] rounded-[24px] mb-6 p-4 shadow-lg shadow-blue-500/20 flex flex-col items-center justify-center border border-blue-200">
                                <RealisticQRCode amount={parseFloat(finalAmount)} merchantName={listing.sellerId?.name} size={130} />
                            </div>
                            <p className="text-[12px] font-bold text-[#0f172a] mb-1">₹{finalAmount}</p>
                            <p className="text-[11px] text-[#64748b] font-medium max-w-[220px] leading-relaxed">Scan QR code with any UPI app<br/>(Google Pay, PhonePe, Paytm, BHIM)</p>
                        </div>

                        <div className="relative flex items-center py-2 mb-6">
                            <div className="flex-grow border-t border-[#e2e8f0]"></div>
                            <span className="flex-shrink-0 mx-4 text-[#94a3b8] text-[11px] font-bold italic lowercase">or enter UPI ID manually</span>
                            <div className="flex-grow border-t border-[#e2e8f0]"></div>
                        </div>

                        <div className="mb-6 mt-2">
                            <label className="block text-[10px] font-extrabold text-[#64748b] uppercase tracking-[0.1em] mb-2">UPI ID</label>
                            <div className="relative">
                                <input type="text" value={upi} onChange={(e) => setUpi(e.target.value)} className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl py-3.5 px-4 focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none text-[14px] font-bold text-[#0f172a]" />
                                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#e2e8f0] hover:bg-[#cbd5e1] text-[#334155] text-[11px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-md transition duration-200 shadow-sm">Verify</button>
                            </div>
                        </div>

                        <button onClick={handlePayment} disabled={loading} className="w-full bg-[#0d59f2] hover:bg-blue-700 text-white font-extrabold py-4 rounded-xl shadow-xl shadow-blue-500/30 flex items-center justify-center gap-2 transition disabled:opacity-70 text-[15px] tracking-wide mt-2">
                            {loading ? 'Processing...' : 'Complete Payment'} <span className="text-xl leading-none">&rarr;</span>
                        </button>

                        <div className="flex justify-center gap-7 mt-8 text-[9px] font-extrabold text-[#94a3b8] uppercase tracking-[0.1em]">
                            <span className="flex items-center gap-1.5"><ShieldCheck className="w-[14px] h-[14px]" /> PCI Compliant</span>
                            <span className="flex items-center gap-1.5"><Lock className="w-[14px] h-[14px]" /> Secure SSL</span>
                            <span className="flex items-center gap-1.5"><ShieldCheck className="w-[14px] h-[14px]" /> Fraud Protection</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
