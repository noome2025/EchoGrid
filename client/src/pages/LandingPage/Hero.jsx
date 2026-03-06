import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

export default function Hero() {
    return (
        <>
            <nav className="flex items-center justify-between px-10 py-5 bg-white border-b border-[#e2e8f0] sticky top-0 z-50">
                <div className="flex items-center gap-2.5">
                    <div className="bg-[#0d59f2] text-white p-2 rounded-full shadow-md shadow-blue-500/20">
                        <Zap className="w-[18px] h-[18px]" fill="currentColor" strokeWidth={0} />
                    </div>
                    <span className="font-extrabold text-[#0f172a] text-[18px] tracking-tight">EchoGrid</span>
                </div>
                <div className="hidden md:flex items-center gap-9 text-[13px] font-extrabold text-[#64748b]">
                    <span className="hover:text-[#0f172a] transition cursor-pointer">Product</span>
                    <span className="hover:text-[#0f172a] transition cursor-pointer">Features</span>
                    <span className="hover:text-[#0f172a] transition cursor-pointer">How it Works</span>
                    <span className="hover:text-[#0f172a] transition cursor-pointer">Pricing</span>
                </div>
                <div className="flex items-center gap-6 text-[13px] font-extrabold">
                    <Link to="/login" className="text-[#0f172a] hover:text-[#0d59f2] transition">Login</Link>
                    <Link to="/register" className="bg-[#0d59f2] text-white px-6 py-3 rounded-full hover:bg-blue-700 transition shadow-lg shadow-blue-500/30 tracking-wide">Start Sharing</Link>
                </div>
            </nav>

            <main className="max-w-[1280px] mx-auto px-10 pt-24 pb-16">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="pr-4">
                        <div className="inline-flex bg-[#eff6ff] border border-[#dbeafe] text-[#0d59f2] text-[10px] font-extrabold px-3 py-1.5 rounded-full mb-8 tracking-[0.05em] uppercase">
                            <div className="w-1.5 h-1.5 bg-[#0d59f2] rounded-full mr-2 my-auto animate-pulse"></div> Live in 500+ Neighborhoods
                        </div>
                        <h1 className="text-[56px] font-black text-[#0f172a] leading-[1.1] mb-6 tracking-tight">
                            Turn Your Roof into a <span className="text-[#0d59f2]">Power Plant</span>
                        </h1>
                        <p className="text-[16px] text-[#64748b] mb-10 max-w-lg leading-relaxed font-medium">
                            Automatically share excess solar energy with your neighbors and build a <span className="font-extrabold text-green-600">greener</span> community while earning rewards for every kilowatt.
                        </p>
                        <div className="flex items-center gap-4 mb-12">
                            <Link to="/register" className="bg-[#0d59f2] hover:bg-blue-700 text-white font-extrabold px-8 py-4 rounded-full transition flex items-center gap-3 shadow-xl shadow-blue-500/30 text-[15px] tracking-wide">
                                Start Sharing Now <span className="text-xl leading-none">&rarr;</span>
                            </Link>
                            <button className="bg-white border-2 border-[#e2e8f0] text-[#0f172a] font-extrabold px-8 py-4 rounded-full hover:bg-[#f8fafc] transition shadow-sm text-[15px] tracking-wide">
                                View Demo
                            </button>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex -space-x-3">
                                <img src="https://i.pravatar.cc/100?u=1" className="w-10 h-10 rounded-full border-[3px] border-[#f8fafc] shadow-sm" />
                                <img src="https://i.pravatar.cc/100?u=2" className="w-10 h-10 rounded-full border-[3px] border-[#f8fafc] shadow-sm" />
                                <div className="w-10 h-10 rounded-full bg-[#f1f5f9] border-[3px] border-[#f8fafc] shadow-sm flex items-center justify-center text-[10px] font-black text-[#64748b]">+</div>
                            </div>
                            <span className="text-[12px] font-bold text-[#64748b]">Joined by 12,000+ local providers</span>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-green-50 rounded-[40px] transform rotate-3 scale-105 opacity-50 z-0"></div>
                        <div className="bg-white rounded-[40px] p-4 shadow-2xl shadow-blue-900/10 relative z-10 border border-white">
                            <img src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80" alt="Modern solar home" className="rounded-[32px] object-cover h-[400px] w-full" />
                            <div className="absolute bottom-10 left-10 right-10 bg-white/90 backdrop-blur-md p-6 rounded-3xl flex items-center justify-between shadow-2xl border border-white/50">
                                <div>
                                    <p className="text-[9px] font-extrabold text-[#94a3b8] uppercase tracking-[0.1em] mb-1">Live Generation</p>
                                    <p className="text-[28px] font-black text-[#0f172a] tracking-tight">4.8 kWh <span className="text-[12px] font-bold text-[#64748b] ml-1">Generated this hour</span></p>
                                </div>
                                <div className="flex items-center gap-1.5 text-green-700 text-[11px] font-black bg-green-100 px-3 py-1.5 rounded-[8px] uppercase tracking-wider">
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Active
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
