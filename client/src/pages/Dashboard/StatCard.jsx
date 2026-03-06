export default function StatCard({ title, value, unit, badgeText, badgeClass, icon: Icon, iconClass, iconBgClass }) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-between h-[155px] hover:shadow-md transition duration-300">
      <div className="flex justify-between items-start">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${iconBgClass}`}>
          <Icon className={`w-5 h-5 ${iconClass}`} strokeWidth={2.5} />
        </div>
        {badgeText && (
          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-md ${badgeClass}`}>
            {badgeText}
          </span>
        )}
      </div>
      <div className="mt-auto">
        <h3 className="text-[13px] font-medium text-gray-500 mb-1">{title}</h3>
        <p className="text-3xl font-extrabold text-gray-900 flex items-baseline gap-1 font-sans tracking-tight">
          {value} {unit && <span className="text-sm font-semibold text-gray-400 ml-1">{unit}</span>}
        </p>
      </div>
    </div>
  );
}