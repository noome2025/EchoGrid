import { Link } from 'react-router-dom';

export default function CTA() {
    return (
        <div className="max-w-[1280px] mx-auto px-10 pb-24">
            <div className="bg-[#0d59f2] rounded-[48px] px-8 py-20 text-center relative overflow-hidden shadow-2xl shadow-blue-500/20">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-400 rounded-full blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/3"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500 rounded-full blur-[80px] opacity-20 translate-y-1/2 -translate-x-1/4"></div>

                <div className="relative z-10 max-w-3xl mx-auto">
                    <h2 className="text-[44px] tracking-tight font-black text-white mb-6 leading-[1.1]">Ready to join the green energy revolution?</h2>
                    <p className="text-blue-100 text-[16px] font-medium leading-relaxed mb-10 max-w-xl mx-auto">Setup takes less than 10 minutes. Start earning from your excess solar power today.</p>
                    <div className="flex justify-center items-center gap-4">
                        <Link to="/register" className="bg-white text-[#0d59f2] font-black px-10 py-4 rounded-full text-[14px] hover:bg-gray-50 transition shadow-lg tracking-wide">
                            Join the Network
                        </Link>
                        <button className="bg-blue-600 text-white border border-blue-400 font-extrabold px-10 py-4 rounded-full text-[14px] hover:bg-blue-700 transition tracking-wide">
                            Contact Sales
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
