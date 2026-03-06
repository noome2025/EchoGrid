export default function EnergyChart() {
  return (
    <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] h-full flex flex-col hover:shadow-md transition duration-300">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">Production vs Consumption</h2>
          <p className="text-[13px] text-gray-500 mt-1">Monitoring real-time grid interaction</p>
        </div>
        <div className="flex bg-[#f8f9fa] p-1 rounded-xl">
          <button className="px-4 py-1.5 bg-white shadow-sm rounded-lg text-xs font-bold text-gray-900 relative">24h</button>
          <button className="px-4 py-1.5 text-gray-500 text-xs font-semibold hover:text-gray-900 transition">7d</button>
          <button className="px-4 py-1.5 text-gray-500 text-xs font-semibold hover:text-gray-900 transition">30d</button>
        </div>
      </div>
      
      {/* Mocking the Sleek SVG chart area */}
      <div className="flex-1 relative w-full mt-2 min-h-[200px]">
        <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible" preserveAspectRatio="none">
          {/* Grid lines */}
          <line x1="0" y1="50" x2="500" y2="50" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="0" y1="100" x2="500" y2="100" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="0" y1="150" x2="500" y2="150" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="0" y1="200" x2="500" y2="200" stroke="#f1f5f9" strokeWidth="1" />
          
          {/* Consumption Line (Gray) */}
          <path d="M0,170 C50,160 110,165 170,165 C230,165 250,150 300,150 C360,150 400,175 500,180" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
          
          {/* Production Line (Blue) with smooth curve and gradient fill */}
          <defs>
            <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0d59f2" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#0d59f2" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path d="M0,185 C80,175 160,80 240,40 C300,10 350,10 420,80 C470,130 480,175 500,185 L500,200 L0,200 Z" fill="url(#blueGrad)" />
          <path d="M0,185 C80,175 160,80 240,40 C300,10 350,10 420,80 C470,130 480,175 500,185" fill="none" stroke="#0d59f2" strokeWidth="3" />
        </svg>
        
        {/* X-axis labels */}
        <div className="absolute bottom-[-32px] left-0 right-0 flex justify-between text-[11px] font-bold text-gray-400">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>23:59</span>
        </div>
      </div>

      <div className="flex items-center gap-8 mt-12 mb-2">
        <div className="flex items-center gap-2.5">
          <div className="w-3.5 h-3.5 rounded-full bg-[#0d59f2] shadow-sm"></div>
          <span className="text-[13px] font-semibold text-gray-700">Production</span>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="w-3.5 h-3.5 rounded-full bg-gray-400 shadow-sm"></div>
          <span className="text-[13px] font-semibold text-gray-700">Consumption</span>
        </div>
      </div>
    </div>
  );
}