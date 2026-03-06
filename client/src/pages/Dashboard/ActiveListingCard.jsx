export default function ActiveListingCard({ name, initials, energy, rate, type, avatar }) {
  return (
    <div className="flex items-center justify-between py-1">
      <div className="flex items-center gap-3.5">
        <div className="w-[42px] h-[42px] rounded-full bg-blue-50 flex items-center justify-center text-[#0d59f2] font-bold relative overflow-hidden shrink-0">
          {avatar ? <img src={avatar} alt={name} className="w-full h-full object-cover" /> : initials}
        </div>
        <div>
          <h4 className="text-[13px] font-bold text-gray-900 tracking-tight leading-tight mb-0.5">{name}</h4>
          <p className="text-[9px] font-extrabold text-gray-400 uppercase tracking-wider">{type}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-[13px] font-bold text-[#0d59f2] leading-tight mb-0.5">{energy} kW</p>
        <p className="text-[10px] font-bold text-green-500 tracking-tight">{rate}/kWh</p>
      </div>
    </div>
  );
}