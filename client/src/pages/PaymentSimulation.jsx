import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { formatINR } from '../utils/currencyFormatter';

const PaymentSimulation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { name, price, available } = location.state || {};

    const handleConfirmPayment = () => {
        // Simulate payment confirmation
        alert('Payment Successful!');
        navigate('/success', { state: { name, price, available } });
    };

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-6">Complete Your Purchase</h1>
            <div className="grid grid-cols-2 gap-8">
                <div className="p-6 border rounded-lg shadow-sm">
                    <h2 className="text-lg font-bold mb-4">Order Summary</h2>
                    <p className="text-sm">Product: <span className="font-bold">{name}</span></p>
                    <p className="text-sm">Price: <span className="font-bold">{formatINR(price)}</span></p>
                    <p className="text-sm">Available: <span className="font-bold">{available}</span></p>
                </div>
                <div className="p-6 border rounded-lg shadow-sm">
                    <h2 className="text-lg font-bold mb-4">Secure Payment</h2>
                    <p className="text-sm">Scan the QR code or enter your UPI ID to complete the payment.</p>
                    <div className="w-32 h-32 bg-gray-200 rounded-lg mx-auto mb-4"></div>
                    <button 
                        className="w-full py-2 bg-blue-500 text-white rounded-lg"
                        onClick={handleConfirmPayment}
                    >
                        Confirm Payment
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PaymentSimulation;