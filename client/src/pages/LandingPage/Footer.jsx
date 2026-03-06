import { Zap } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-[#e2e8f0]">
            <div className="max-w-[1280px] mx-auto px-10 pt-20 pb-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="md:col-span-1 pr-6">
                        <div className="flex items-center gap-2 mb-6 text-[#0f172a]">
                            <Zap className="w-[18px] h-[18px] text-[#0d59f2]" fill="currentColor" strokeWidth={0} />
                            <span className="font-extrabold text-[18px] tracking-tight">EchoGrid</span>
                        </div>
                        <p className="text-[12px] text-[#64748b] font-medium leading-[1.8]">Leading the transition to decentralized, peer-to-peer energy sharing for a sustainable and community-powered future.</p>
                        <div className="flex gap-4 mt-6">
                            <div className="w-8 h-8 rounded-full bg-[#f8fafc] border border-[#e2e8f0] flex items-center justify-center text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9] transition cursor-pointer">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-[#f8fafc] border border-[#e2e8f0] flex items-center justify-center text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9] transition cursor-pointer">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-extrabold text-[#0f172a] text-[13px] mb-5 tracking-tight">Product</h4>
                        <ul className="space-y-3.5 text-[12px] font-bold text-[#64748b]">
                            <li className="hover:text-[#0f172a] transition cursor-pointer">How it Works</li>
                            <li className="hover:text-[#0f172a] transition cursor-pointer">Pricing</li>
                            <li className="hover:text-[#0f172a] transition cursor-pointer">Hardware Setup</li>
                            <li className="hover:text-[#0f172a] transition cursor-pointer">Integrations</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-extrabold text-[#0f172a] text-[13px] mb-5 tracking-tight">Resources</h4>
                        <ul className="space-y-3.5 text-[12px] font-bold text-[#64748b]">
                            <li className="hover:text-[#0f172a] transition cursor-pointer">Help Center</li>
                            <li className="hover:text-[#0f172a] transition cursor-pointer">Community</li>
                            <li className="hover:text-[#0f172a] transition cursor-pointer">Developer API</li>
                            <li className="hover:text-[#0f172a] transition cursor-pointer">Green Index</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-extrabold text-[#0f172a] text-[13px] mb-5 tracking-tight">Legal</h4>
                        <ul className="space-y-3.5 text-[12px] font-bold text-[#64748b]">
                            <li className="hover:text-[#0f172a] transition cursor-pointer">Privacy Policy</li>
                            <li className="hover:text-[#0f172a] transition cursor-pointer">Terms of Service</li>
                            <li className="hover:text-[#0f172a] transition cursor-pointer">Cookie Policy</li>
                            <li className="hover:text-[#0f172a] transition cursor-pointer">Compliance</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-[#f1f5f9] pt-8 flex items-center justify-between text-[11px] font-bold text-[#94a3b8]">
                    <p>&copy; 2024 EchoGrid Energy Systems Inc. All rights reserved.</p>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span> System Status: Operational
                    </div>
                </div>
            </div>
        </footer>
    );
}
