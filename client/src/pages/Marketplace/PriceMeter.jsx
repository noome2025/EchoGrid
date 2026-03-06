import { formatINR } from '../../utils/currencyFormatter';

export default function PriceMeter({ floorPrice = 3.0, currentPrice = 4.5, ceilingPrice = 6.0 }) {
    const range = ceilingPrice - floorPrice;
    // Prevent division by zero and cap between 0-100
    const percentage = Math.min(Math.max(((currentPrice - floorPrice) / (range || 1)) * 100, 0), 100);

    return (
        <div className="w-full">
            <div className="flex justify-between text-[11px] font-bold text-[#64748b] mb-2 uppercase tracking-wider">
                <span>Floor: {formatINR(floorPrice)}</span>
                <span className="text-[#0d59f2]">Current: {formatINR(currentPrice)}</span>
                <span>Ceil: {formatINR(ceilingPrice)}</span>
            </div>
            <div className="relative h-2.5 bg-gray-200 rounded-full overflow-hidden">
                {/* Gradient fill for the meter */}
                <div
                    className="absolute top-0 left-0 h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-green-400 via-blue-500 to-red-500"
                    style={{ width: '100%' }}
                />
                {/* Cover the right side to simulate meter filling up to 'percentage' */}
                <div
                    className="absolute top-0 right-0 h-full bg-gray-200 transition-all duration-500 ease-out"
                    style={{ width: `${100 - percentage}%` }}
                />
            </div>
            <div className="relative mt-2">
                {/* Tick marker */}
                <div
                    className="absolute top-[-14px] w-0.5 h-4 bg-white border border-gray-400 rounded-sm shadow-sm transition-all duration-500 ease-out z-10"
                    style={{ left: `${percentage}%` }}
                />
            </div>
        </div>
    );
}
