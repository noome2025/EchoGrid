import { formatINR } from '../../utils/currencyFormatter';

export default function TransactionTable({ transactions }) {
    const displayTxs = transactions?.length > 0 ? transactions : [
        { _id: 'TX-942051', date: 'Oct 24, 2023', type: 'Energy Sold', energyAmount: 45.5, rate: 0.14, totalAmount: 6.37, status: 'Completed' },
        { _id: 'TX-941988', date: 'Oct 24, 2023', type: 'Energy Bought', energyAmount: 12.0, rate: 0.18, totalAmount: 2.16, status: 'Pending' },
        { _id: 'TX-941724', date: 'Oct 23, 2023', type: 'Energy Sold', energyAmount: 124.2, rate: 0.13, totalAmount: 16.14, status: 'Completed' },
        { _id: 'TX-940552', date: 'Oct 22, 2023', type: 'Energy Sold', energyAmount: 82.0, rate: 0.14, totalAmount: 11.48, status: 'Completed' },
        { _id: 'TX-940012', date: 'Oct 21, 2023', type: 'Energy Bought', energyAmount: 30.0, rate: 0.17, totalAmount: 5.10, status: 'Completed' },
    ];

    return (
        <div className="bg-white rounded-3xl border border-[#e2e8f0] overflow-hidden shadow-sm">
            <table className="w-full text-left text-[14px] text-[#475569]">
                <thead className="bg-[#f8fafc] text-[10px] uppercase font-extrabold tracking-[0.1em] text-[#64748b] border-b border-[#e2e8f0]">
                    <tr>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Transaction ID</th>
                        <th className="px-6 py-4">Type</th>
                        <th className="px-6 py-4">Energy Amount</th>
                        <th className="px-6 py-4">Rate</th>
                        <th className="px-6 py-4">Total Amount</th>
                        <th className="px-6 py-4">Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9]">
                    {displayTxs.map((tx, idx) => {
                        const isSold = tx.type === 'Energy Sold';
                        return (
                        <tr key={idx} className="hover:bg-[#f8fafc] transition">
                            <td className="px-6 py-5 whitespace-nowrap text-[#0f172a] font-bold">{tx.date}</td>
                            <td className="px-6 py-5 text-[#94a3b8] font-mono text-[13px]">{tx._id}</td>
                            <td className="px-6 py-5 flex items-center gap-2 font-bold text-[#334155]">
                                <span className={`w-2 h-2 rounded-full \${isSold ? 'bg-green-500' : 'bg-[#0d59f2]'}`}></span>
                                {tx.type}
                            </td>
                            <td className="px-6 py-5 font-bold text-[#334155]">{tx.energyAmount} kWh</td>
                            <td className="px-6 py-5 text-[#64748b]">{formatINR(tx.rate)}/kWh</td>
                            <td className="px-6 py-5 font-black text-[#0f172a]">{formatINR(tx.totalAmount)}</td>
                            <td className="px-6 py-5">
                                <span className={`text-[11px] font-extrabold px-3 py-1.5 rounded-full \${tx.status === 'Completed' ? 'bg-green-100/50 text-green-700' : 'bg-orange-100/50 text-orange-700'}`}>
                                    {tx.status}
                                </span>
                            </td>
            </tr>
            );
                })}
        </tbody>
        </table >
        <div className="bg-white border-t border-[#e2e8f0] px-6 py-4 flex items-center justify-between text-[13px] text-[#64748b] font-medium">
            <span>Showing 1-5 of 142 transactions</span>
            <div className="flex items-center gap-1.5">
                <button className="w-8 h-8 rounded-full border border-[#e2e8f0] flex items-center justify-center bg-white hover:bg-[#f1f5f9] transition">&lsaquo;</button>
                <button className="w-8 h-8 rounded-full bg-[#0d59f2] text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/20">1</button>
                <button className="w-8 h-8 rounded-full border border-[#e2e8f0] flex items-center justify-center bg-white hover:bg-[#f1f5f9] transition font-bold text-[#334155]">2</button>
                <button className="w-8 h-8 rounded-full border border-[#e2e8f0] flex items-center justify-center bg-white hover:bg-[#f1f5f9] transition font-bold text-[#334155]">3</button>
                <button className="w-8 h-8 rounded-full border border-[#e2e8f0] flex items-center justify-center bg-white hover:bg-[#f1f5f9] transition">&rsaquo;</button>
            </div>
        </div>
    </div >
  );
}
