import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Check, ChevronRight, Lock, Shield, Zap } from 'lucide-react';
import { formatINR } from '../../utils/currencyFormatter';

export default function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [loading, setLoading] = useState(false);

  const orderData = location.state || {
    seller: {
      name: 'Sarah Jenkins',
      verified: true,
      rating: 4.9,
      trades: 126,
      image: 'https://i.pravatar.cc/150?u=a042581f4e29026704a'
    },
    energyAmount: 145.5,
    ratePerUnit: 0.14,
    networkFee: 0.41,
    totalCost: 20.78
  };

  const handleCompletePayment = async () => {
    setLoading(true);
    setTimeout(() => {
      navigate('/success', {
        state: {
          finalAmount: orderData.totalCost,
          seller: orderData.seller.name,
          amount: orderData.energyAmount
        }
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Complete Your Purchase</h1>
          <p className="text-gray-600">Review your solar energy transaction details from {orderData.seller.name}.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Seller Info */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-4">
                <img
                  src={orderData.seller.image}
                  alt={orderData.seller.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-extrabold text-gray-900">{orderData.seller.name}</h3>
                    {orderData.seller.verified && (
                      <Check className="w-5 h-5 text-blue-600" strokeWidth={3} />
                    )}
                  </div>
                  <p className="text-sm text-gray-600">Verified Solar Producer</p>
                  <p className="text-xs text-gray-500 mt-1">
                    ⭐ {orderData.seller.rating} • {orderData.seller.trades} trades
                  </p>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <h3 className="font-extrabold text-lg text-gray-900 mb-6">Order Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between pb-4 border-b border-gray-200">
                  <span className="text-gray-600">Energy Amount</span>
                  <span className="font-extrabold text-gray-900">{orderData.energyAmount} kWh</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-gray-200">
                  <span className="text-gray-600">Rate per Unit</span>
                  <span className="font-extrabold text-gray-900">{formatINR(orderData.ratePerUnit)}/kWh</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-gray-200">
                  <span className="text-gray-600">Network Fee (2%)</span>
                  <span className="font-extrabold text-gray-900">{formatINR(orderData.networkFee)}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="font-extrabold text-gray-900">Total Cost</span>
                  <span className="text-3xl font-black text-blue-600">{formatINR(orderData.totalCost)}</span>
                </div>
              </div>
            </div>

            {/* Environmental Impact */}
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
              <h3 className="font-extrabold text-green-900 mb-2">Environmental Impact</h3>
              <p className="text-green-800 text-sm">
                By choosing peer-to-peer solar, you are preventing approximately <span className="font-extrabold">58.2 kg CO2 emissions</span> with this single transaction.
              </p>
            </div>
          </div>

          {/* Right Column - Payment */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg sticky top-24">
              <h3 className="font-extrabold text-lg text-gray-900 mb-2">Secure Payment</h3>
              <p className="text-gray-600 text-sm mb-6">Choose your preferred payment method</p>

              {/* Tabs */}
              <div className="flex gap-2 mb-8 bg-gray-100 p-1 rounded-xl">
                {['upi', 'card', 'netbanking'].map(method => (
                  <button
                    key={method}
                    onClick={() => setPaymentMethod(method)}
                    className={`flex-1 py-2.5 px-3 rounded-lg font-bold text-xs uppercase transition ${
                      paymentMethod === method
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {method === 'upi' && 'UPI'}
                    {method === 'card' && 'Card'}
                    {method === 'netbanking' && 'Net Banking'}
                  </button>
                ))}
              </div>

              {paymentMethod === 'upi' && (
                <div className="space-y-6 mb-8">
                  <div className="bg-gradient-to-br from-orange-400 to-orange-500 p-4 rounded-xl flex justify-center">
                    <div className="w-24 h-24 bg-white rounded flex items-center justify-center text-2xl">⬚</div>
                  </div>
                  <p className="text-xs text-gray-600 text-center">Scan QR code using any UPI app</p>
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center">
                      <span className="px-2 bg-white text-gray-600 text-xs">or enter UPI ID</span>
                    </div>
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="username@bankname"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>
              )}

              <button
                onClick={handleCompletePayment}
                disabled={loading || paymentMethod !== 'upi'}
                className={`w-full py-4 px-6 rounded-xl font-extrabold text-white uppercase text-sm transition flex items-center justify-center gap-2 ${
                  loading || paymentMethod !== 'upi'
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/30'
                }`}
              >
                {loading ? (
                  <>
                    <div className="animate-spin h-4 w-4 border-b-2 border-white rounded-full"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    Complete Payment <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex justify-around gap-2 mt-8 pt-6 border-t border-gray-200 text-xs">
                <div className="flex flex-col items-center gap-1">
                  <Shield className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 font-bold">PCI Compliant</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Lock className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 font-bold">Secure SSL</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Check className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 font-bold">Fraud Protection</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
