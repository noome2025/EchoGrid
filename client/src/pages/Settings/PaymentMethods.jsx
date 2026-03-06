import { useState, useEffect } from 'react';
import { Plus, Trash2, Check, X, Edit2, CreditCard, QrCode } from 'lucide-react';
import apiClient from '../../utils/apiClient';

export default function PaymentMethods({ onSave }) {
    const [isAddingMethod, setIsAddingMethod] = useState(false);
    const [loading, setLoading] = useState(false);
    const [paymentMethods, setPaymentMethods] = useState([
        {
            id: 1,
            type: 'upi',
            upiId: 'alex.rivers@okhdfcbank',
            qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=alex.rivers@okhdfcbank',
            name: 'Primary UPI',
            isPrimary: true,
            addedDate: '2024-01-15'
        }
    ]);

    const [newMethod, setNewMethod] = useState({
        type: 'upi',
        upiId: '',
        bankName: '',
        accountNumber: '',
        ifscCode: '',
        accountHolder: '',
        qrCodeInput: ''
    });

    const [editingId, setEditingId] = useState(null);

    // Fetch payment methods on mount
    useEffect(() => {
        const fetchPaymentMethods = async () => {
            try {
                const res = await apiClient.get('/user/payment-methods');
                const methodsData = res.data.data || res.data;
                if (methodsData && methodsData.length > 0) {
                    setPaymentMethods(methodsData);
                }
            } catch (err) {
                console.error('Failed to fetch payment methods:', err);
            }
        };
        fetchPaymentMethods();
    }, []);

    // Save payment methods to database
    const savePaymentMethodsToDb = async (methods) => {
        try {
            const res = await apiClient.post('/user/payment-methods', {
                paymentMethods: methods
            });
            
            if (!res.data.success) {
                alert('❌ ' + (res.data.msg || 'Failed to save payment methods'));
            }
        } catch (err) {
            console.error('Failed to save payment methods:', err);
            const errorMsg = err.response?.data?.msg || err.message || 'Failed to save payment methods';
            alert('❌ ' + errorMsg);
        }
    };

    const handleAddMethod = async () => {
        if (newMethod.type === 'upi' && !newMethod.upiId.trim()) {
            alert('Please enter UPI ID');
            return;
        }
        if (newMethod.type === 'bank' && !newMethod.accountNumber.trim()) {
            alert('Please enter account number');
            return;
        }

        setLoading(true);
        const method = {
            id: Date.now(),
            type: newMethod.type,
            upiId: newMethod.upiId,
            bankName: newMethod.bankName,
            accountNumber: newMethod.accountNumber,
            ifscCode: newMethod.ifscCode,
            accountHolder: newMethod.accountHolder,
            qrCode: newMethod.qrCodeInput || `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=${newMethod.upiId}`,
            name: newMethod.type === 'upi' ? `UPI - ${newMethod.upiId.split('@')[0]}` : `${newMethod.bankName} - ${newMethod.accountNumber.slice(-4)}`,
            isPrimary: paymentMethods.length === 0,
            addedDate: new Date().toISOString().split('T')[0]
        };

        const updatedMethods = [...paymentMethods, method];
        setPaymentMethods(updatedMethods);
        await savePaymentMethodsToDb(updatedMethods);
        setNewMethod({
            type: 'upi',
            upiId: '',
            bankName: '',
            accountNumber: '',
            ifscCode: '',
            accountHolder: '',
            qrCodeInput: ''
        });
        setIsAddingMethod(false);
        setLoading(false);
        onSave && onSave();
    };

    const handleDeleteMethod = async (id) => {
        setLoading(true);
        const updatedMethods = paymentMethods.filter(m => m.id !== id);
        
        // If deleted method was primary, make first one primary
        if (paymentMethods.find(m => m.id === id)?.isPrimary && updatedMethods.length > 0) {
            updatedMethods[0].isPrimary = true;
        }

        setPaymentMethods(updatedMethods);
        await savePaymentMethodsToDb(updatedMethods);
        setLoading(false);
        onSave && onSave();
    };

    const handleSetPrimary = async (id) => {
        const updated = paymentMethods.map(m => ({
            ...m,
            isPrimary: m.id === id
        }));
        setPaymentMethods(updated);
        await savePaymentMethodsToDb(updated);
        onSave && onSave();
    };

    const handleQRCodeUpload = (e) => {
        const file = e.target.files?.[0];
        if (file && file.size <= 500000) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewMethod({ ...newMethod, qrCodeInput: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-extrabold text-[#0f172a] tracking-tight">Payment Methods</h2>
                {!isAddingMethod && (
                    <button 
                        onClick={() => setIsAddingMethod(true)}
                        className="text-[#0d59f2] text-[13px] font-bold hover:underline transition flex items-center gap-1"
                    >
                        <Plus className="w-4 h-4" /> Add Payment Method
                    </button>
                )}
            </div>

            {/* Existing Payment Methods */}
            {paymentMethods.length > 0 && (
                <div className="space-y-4 mb-8">
                    {paymentMethods.map((method) => (
                        <div key={method.id} className="bg-white rounded-3xl border-2 border-[#e2e8f0] p-6 shadow-sm hover:shadow-md transition">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-4">
                                        {method.type === 'upi' ? (
                                            <div className="bg-purple-100 p-2.5 rounded-lg">
                                                <QrCode className="w-5 h-5 text-purple-600" />
                                            </div>
                                        ) : (
                                            <div className="bg-blue-100 p-2.5 rounded-lg">
                                                <CreditCard className="w-5 h-5 text-blue-600" />
                                            </div>
                                        )}
                                        <div>
                                            <h3 className="font-extrabold text-[#0f172a] text-[15px] flex items-center gap-2">
                                                {method.name}
                                                {method.isPrimary && (
                                                    <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2.5 py-1 rounded-full">PRIMARY</span>
                                                )}
                                            </h3>
                                            <p className="text-[12px] text-[#64748b] font-medium mt-1">
                                                {method.type === 'upi' ? method.upiId : `${method.bankName} • ${method.accountNumber.slice(-4)}`}
                                            </p>
                                        </div>
                                    </div>

                                    {/* QR Code Display */}
                                    {method.qrCode && method.type === 'upi' && (
                                        <div className="mt-4 p-4 bg-[#f8fafc] rounded-xl border border-[#e2e8f0] inline-block">
                                            <img src={method.qrCode} alt="UPI QR Code" className="w-[120px] h-[120px] rounded-lg" />
                                            <p className="text-[10px] text-[#64748b] font-bold mt-2 text-center">UPI Payment QR</p>
                                        </div>
                                    )}

                                    {/* Bank Details */}
                                    {method.type === 'bank' && (
                                        <div className="mt-4 p-4 bg-[#f8fafc] rounded-xl border border-[#e2e8f0]">
                                            <div className="grid grid-cols-2 gap-4 text-[13px]">
                                                <div>
                                                    <p className="text-[10px] font-extrabold text-[#94a3b8] uppercase tracking-wider">Account Holder</p>
                                                    <p className="font-bold text-[#0f172a] mt-1">{method.accountHolder}</p>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-extrabold text-[#94a3b8] uppercase tracking-wider">Account Number</p>
                                                    <p className="font-bold text-[#0f172a] mt-1">••••{method.accountNumber.slice(-4)}</p>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-extrabold text-[#94a3b8] uppercase tracking-wider">Bank Name</p>
                                                    <p className="font-bold text-[#0f172a] mt-1">{method.bankName}</p>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-extrabold text-[#94a3b8] uppercase tracking-wider">IFSC Code</p>
                                                    <p className="font-bold text-[#0f172a] mt-1">{method.ifscCode}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <p className="text-[11px] text-[#94a3b8] font-medium mt-3">Added on {method.addedDate}</p>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2 ml-6">
                                    {!method.isPrimary && (
                                        <button
                                            onClick={() => handleSetPrimary(method.id)}
                                            className="px-4 py-2 text-[12px] font-bold text-[#0d59f2] bg-blue-50 hover:bg-blue-100 rounded-lg transition"
                                        >
                                            Set as Primary
                                        </button>
                                    )}
                                    <button
                                        onClick={() => handleDeleteMethod(method.id)}
                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Add New Payment Method Form */}
            {isAddingMethod && (
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl border-2 border-dashed border-[#0d59f2]/30 p-8 mb-8">
                    <h3 className="text-lg font-extrabold text-[#0f172a] mb-6">Add Payment Method</h3>

                    {/* Method Type Selection */}
                    <div className="mb-6">
                        <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-3">Payment Type</label>
                        <div className="flex gap-4">
                            <label className="flex items-center gap-2 cursor-pointer p-3 rounded-xl bg-white border-2 transition" style={{ borderColor: newMethod.type === 'upi' ? '#0d59f2' : '#e2e8f0', backgroundColor: newMethod.type === 'upi' ? '#f0f5ff' : 'white' }}>
                                <input
                                    type="radio"
                                    value="upi"
                                    checked={newMethod.type === 'upi'}
                                    onChange={(e) => setNewMethod({ ...newMethod, type: e.target.value })}
                                    className="w-4 h-4 cursor-pointer"
                                />
                                <span className="font-bold text-[#0f172a]">UPI (Recommended)</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer p-3 rounded-xl bg-white border-2 transition" style={{ borderColor: newMethod.type === 'bank' ? '#0d59f2' : '#e2e8f0', backgroundColor: newMethod.type === 'bank' ? '#f0f5ff' : 'white' }}>
                                <input
                                    type="radio"
                                    value="bank"
                                    checked={newMethod.type === 'bank'}
                                    onChange={(e) => setNewMethod({ ...newMethod, type: e.target.value })}
                                    className="w-4 h-4 cursor-pointer"
                                />
                                <span className="font-bold text-[#0f172a]">Bank Transfer</span>
                            </label>
                        </div>
                    </div>

                    {/* UPI Form */}
                    {newMethod.type === 'upi' && (
                        <div className="space-y-4">
                            <div>
                                <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">UPI ID</label>
                                <input
                                    type="text"
                                    value={newMethod.upiId}
                                    onChange={(e) => setNewMethod({ ...newMethod, upiId: e.target.value })}
                                    placeholder="e.g., yourname@okhdfcbank"
                                    className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold text-[#0f172a] focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white"
                                />
                                <p className="text-[11px] text-[#94a3b8] font-medium mt-1">Your UPI handle for receiving payments</p>
                            </div>

                            <div>
                                <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">QR Code (Optional)</label>
                                <div className="border-2 border-dashed border-[#0d59f2]/30 rounded-xl p-6 text-center bg-white">
                                    {newMethod.qrCodeInput ? (
                                        <div className="flex flex-col items-center gap-3">
                                            <img src={newMethod.qrCodeInput} alt="QR Preview" className="w-[120px] h-[120px] rounded-lg border border-[#e2e8f0]" />
                                            <button
                                                onClick={() => setNewMethod({ ...newMethod, qrCodeInput: '' })}
                                                className="text-[12px] font-bold text-red-500 hover:underline"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    ) : (
                                        <label className="cursor-pointer">
                                            <div className="flex flex-col items-center gap-2">
                                                <QrCode className="w-8 h-8 text-[#0d59f2]" />
                                                <p className="text-[13px] font-bold text-[#0f172a]">Upload UPI QR Code</p>
                                                <p className="text-[11px] text-[#64748b]">PNG or JPG. Max 500KB</p>
                                            </div>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleQRCodeUpload}
                                                className="hidden"
                                            />
                                        </label>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Bank Transfer Form */}
                    {newMethod.type === 'bank' && (
                        <div className="space-y-4">
                            <div>
                                <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Account Holder Name</label>
                                <input
                                    type="text"
                                    value={newMethod.accountHolder}
                                    onChange={(e) => setNewMethod({ ...newMethod, accountHolder: e.target.value })}
                                    placeholder="Full name"
                                    className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold text-[#0f172a] focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Bank Name</label>
                                    <input
                                        type="text"
                                        value={newMethod.bankName}
                                        onChange={(e) => setNewMethod({ ...newMethod, bankName: e.target.value })}
                                        placeholder="e.g., HDFC Bank"
                                        className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold text-[#0f172a] focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">IFSC Code</label>
                                    <input
                                        type="text"
                                        value={newMethod.ifscCode}
                                        onChange={(e) => setNewMethod({ ...newMethod, ifscCode: e.target.value.toUpperCase() })}
                                        placeholder="e.g., HDFC0001234"
                                        className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold text-[#0f172a] focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Account Number</label>
                                <input
                                    type="text"
                                    value={newMethod.accountNumber}
                                    onChange={(e) => setNewMethod({ ...newMethod, accountNumber: e.target.value })}
                                    placeholder="Enter account number"
                                    className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold text-[#0f172a] focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white"
                                />
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-[#0d59f2]/20">
                        <button
                            onClick={() => setIsAddingMethod(false)}
                            className="px-6 py-3 rounded-xl border-2 border-[#e2e8f0] text-[#475569] font-bold text-[13px] hover:bg-white transition flex items-center gap-2"
                        >
                            <X className="w-4 h-4" /> Cancel
                        </button>
                        <button
                            onClick={handleAddMethod}
                            className="px-6 py-3 rounded-xl bg-[#0d59f2] text-white font-bold text-[13px] hover:bg-blue-700 shadow-md shadow-blue-500/20 transition flex items-center gap-2"
                        >
                            <Check className="w-4 h-4" /> Add Payment Method
                        </button>
                    </div>
                </div>
            )}

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex items-start gap-4">
                <div className="bg-[#0d59f2] p-1.5 rounded-full text-white mt-0.5 flex-shrink-0">
                    <QrCode className="w-4 h-4" />
                </div>
                <div>
                    <h4 className="font-extrabold text-[#0d59f2] text-[13px] mb-1">Payment Methods Note</h4>
                    <p className="text-[13px] text-[#475569] leading-relaxed font-medium">
                        • <strong>UPI is recommended</strong> for fastest payments and instant verification.<br />
                        • Your QR code will be displayed during checkout when customers buy your energy.<br />
                        • Bank transfers are processed manually within 24-48 hours.<br />
                        • Set a primary payment method to receive payments by default.<br />
                        • All payment information is encrypted and secure.
                    </p>
                </div>
            </div>
        </div>
    );
}
