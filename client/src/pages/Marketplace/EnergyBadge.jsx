export default function EnergyBadge({ type }) {
    const isSolar = type === 'SOLAR';
    const isWind = type === 'WIND' || type === 'WIND/SOLAR';
    const isStorage = type === 'STORAGE';

    let bgClass = "bg-gray-100 text-gray-700";
    if (isSolar) bgClass = "bg-green-100 text-green-700";
    else if (isWind) bgClass = "bg-blue-100 text-[#0d59f2]";
    else if (isStorage) bgClass = "bg-orange-100 text-orange-600";

    return (
        <span className={`text-[9px] font-extrabold px-2.5 py-1.5 rounded-[8px] uppercase tracking-wider flex items-center gap-1 ${bgClass}`}>
            {isSolar && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>}
            {isWind && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" /><path d="M9.6 4.6A2 2 0 1 1 11 8H2" /><path d="M12.6 19.4A2 2 0 1 0 14 16H2" /></svg>}
            {!(isSolar || isWind) && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2" ry="2"></rect><line x1="22" y1="10" x2="22" y2="14"></line></svg>}
            {type}
        </span>
    );
}
