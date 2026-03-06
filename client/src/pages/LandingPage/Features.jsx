import { Zap, ShieldCheck, Activity, CreditCard } from 'lucide-react';

export default function Features() {
    return (
        <>
            <div className="bg-white py-16">
                <div className="max-w-[1280px] mx-auto px-10 border-b border-[#f1f5f9] pb-16">
                    <p className="text-[#94a3b8] text-[9px] font-extrabold uppercase tracking-[0.2em] text-center mb-8">Trusted by Industry Leaders</p>
                    <div className="flex flex-wrap justify-between items-center gap-8 opacity-40 grayscale font-black italic text-xl tracking-tighter">
                        <span>SOLAR-CORP</span>
                        <span>GRID-FLOW</span>
                        <span>ECO-PAY</span>
                        <span>NEO-GEN</span>
                        <span>UP-SOLAR</span>
                        <span>SAFE-TRANS</span>
                    </div>
                    <div className="flex justify-center gap-12 mt-10 text-[9px] font-extrabold text-[#94a3b8] uppercase tracking-[0.1em]">
                        <span className="flex items-center gap-1.5"><ShieldCheck className="w-[14px] h-[14px] text-[#0d59f2]" /> AES-256 Encryption</span>
                        <span className="flex items-center gap-1.5"><ShieldCheck className="w-[14px] h-[14px] text-[#0d59f2]" /> ISO 27001 Certified</span>
                        <span className="flex items-center gap-1.5"><ShieldCheck className="w-[14px] h-[14px] text-[#0d59f2]" /> PCI DSS Compliant</span>
                    </div>
                </div>

                <div className="max-w-[1280px] mx-auto px-10 pt-24 pb-10 text-center">
                    <p className="text-[#0d59f2] text-[10px] font-black uppercase tracking-[0.2em] mb-4">Empowering Independence</p>
                    <h2 className="text-[40px] font-black text-[#0f172a] tracking-tight mb-5">Advanced Energy Intelligence</h2>
                    <p className="text-[#64748b] font-medium max-w-2xl mx-auto mb-20 leading-relaxed text-[15px]">
                        Our platform uses AI-driven protocols and secure grid integration to make peer-to-peer energy sharing effortless and profitable.
                    </p>

                    <div className="grid md:grid-cols-3 gap-8 text-left">
                        <div className="bg-[#f8fafc] p-[40px] rounded-[32px] border border-[#e2e8f0] shadow-sm hover:shadow-md transition duration-300">
                            <div className="bg-blue-100 w-14 h-14 flex items-center justify-center rounded-2xl mb-8 shadow-sm">
                                <Activity className="w-6 h-6 text-[#0d59f2]" strokeWidth={2.5} />
                            </div>
                            <h3 className="text-[18px] font-extrabold text-[#0f172a] mb-3 tracking-tight">Smart Detection</h3>
                            <p className="text-[#64748b] text-[13px] font-medium leading-[1.8]">AI-driven tracking monitors your household consumption versus generation to identify excess solar energy in real time.</p>
                        </div>
                        <div className="bg-[#f8fafc] p-[40px] rounded-[32px] border border-[#e2e8f0] shadow-sm hover:shadow-md transition duration-300">
                            <div className="bg-blue-100 w-14 h-14 flex items-center justify-center rounded-2xl mb-8 shadow-sm">
                                <Zap className="w-6 h-6 text-[#0d59f2]" strokeWidth={2.5} />
                            </div>
                            <h3 className="text-[18px] font-extrabold text-[#0f172a] mb-3 tracking-tight">Dynamic Pricing</h3>
                            <p className="text-[#64748b] text-[13px] font-medium leading-[1.8]">A fair floor-ceiling market model ensures you get optimal value for every unit shared, adjusted to local grid demand.</p>
                        </div>
                        <div className="bg-[#f8fafc] p-[40px] rounded-[32px] border border-[#e2e8f0] shadow-sm hover:shadow-md transition duration-300">
                            <div className="bg-blue-100 w-14 h-14 flex items-center justify-center rounded-2xl mb-8 shadow-sm">
                                <CreditCard className="w-6 h-6 text-[#0d59f2]" strokeWidth={2.5} />
                            </div>
                            <h3 className="text-[18px] font-extrabold text-[#0f172a] mb-3 tracking-tight">Seamless Payments</h3>
                            <p className="text-[#64748b] text-[13px] font-medium leading-[1.8]">Instant UPI-based settlements for every kilowatt shared. No monthly wait—your earnings are processed as they happen.</p>
                        </div>
                    </div>
                </div>

                <div className="max-w-[1280px] mx-auto px-10 py-24 flex flex-col lg:flex-row items-center gap-20">
                    <div className="flex-1">
                        <h2 className="text-[44px] tracking-tight font-black text-[#0f172a] mb-12">Simple as 1-2-3</h2>

                        <div className="flex gap-6 mb-12">
                            <div className="w-[40px] h-[40px] rounded-full bg-[#0d59f2] text-white flex items-center justify-center font-black text-[15px] shrink-0 shadow-lg shadow-blue-500/20">1</div>
                            <div>
                                <h4 className="text-[18px] font-extrabold text-[#0f172a] mb-2">Connect</h4>
                                <p className="text-[#64748b] text-[14px] font-medium leading-relaxed max-w-sm">Sync your solar inverter to the EchoGrid network effortlessly using our secure IoT bridge.</p>
                            </div>
                        </div>

                        <div className="flex gap-6 mb-12">
                            <div className="w-[40px] h-[40px] rounded-full bg-[#0d59f2] text-white flex items-center justify-center font-black text-[15px] shrink-0 shadow-lg shadow-blue-500/20">2</div>
                            <div>
                                <h4 className="text-[18px] font-extrabold text-[#0f172a] mb-2">Monitor</h4>
                                <p className="text-[#64748b] text-[14px] font-medium leading-relaxed max-w-sm">Track real-time excess energy flow through our intuitive dashboard. You set the limits.</p>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <div className="w-[40px] h-[40px] rounded-full bg-[#0d59f2] text-white flex items-center justify-center font-black text-[15px] shrink-0 shadow-lg shadow-blue-500/20">3</div>
                            <div>
                                <h4 className="text-[18px] font-extrabold text-[#0f172a] mb-2">Earn</h4>
                                <p className="text-[#64748b] text-[14px] font-medium leading-relaxed max-w-sm">Receive automatic credits and instant UPI payments as your neighbors consume your excess energy.</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 bg-[#f1f5f9] p-6 rounded-[48px] border border-[#e2e8f0] shadow-xl relative overflow-hidden group w-full">
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-transparent opacity-50 z-0"></div>
                        <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80" alt="Inverter Display" className="rounded-[40px] object-cover h-[480px] w-full shadow-2xl relative z-10 filter group-hover:brightness-110 transition duration-500" />
                    </div>
                </div>
            </div>
        </>
    );
}
