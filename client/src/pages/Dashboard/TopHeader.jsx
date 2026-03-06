export default function TopHeader() {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Producer Overview</h1>
        <span className="bg-[#e0e7ff] text-[#0d59f2] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">Live</span>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3 bg-white border border-gray-200 px-4 py-2 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Auto Sharing</span>
          <div className="w-10 h-5 bg-[#0d59f2] rounded-full relative cursor-pointer shadow-inner">
            <div className="w-4 h-4 bg-white rounded-full absolute top-[2px] right-[2px] shadow-sm"></div>
          </div>
        </div>
      </div>
    </div>
  );
}