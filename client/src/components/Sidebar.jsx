import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BarChart2, ArrowLeftRight, LayoutGrid, Settings, Zap, Store } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Usage Analytics', icon: BarChart2, path: '/usage' },
    { name: 'Transactions', icon: ArrowLeftRight, path: '/transactions' },
    { name: 'Grid Status', icon: LayoutGrid, path: '/grid-status' },
    { name: 'Marketplace', icon: Store, path: '/marketplace' },
  ];

  return (
    <aside className="w-[260px] bg-[#f8fafc] border-r border-[#e2e8f0] flex flex-col h-screen sticky top-0 shrink-0">
      <div className="p-7 flex items-center gap-3">
        <div className="bg-[#0d59f2] text-white p-2 rounded-full shadow-md shadow-blue-500/20">
          <Zap className="w-5 h-5" fill="currentColor" strokeWidth={0} />
        </div>
        <div>
          <h1 className="font-extrabold text-[#0f172a] text-[17px] tracking-tight leading-tight">EchoGrid</h1>
          <p className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider">Energy Platform</p>
        </div>
      </div>

      <div className="flex-1 px-4 mt-2">
        <nav className="space-y-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-4 py-3 rounded-xl text-[14px] font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#eff6ff] text-[#0d59f2]'
                    : 'text-[#475569] hover:bg-[#f1f5f9] hover:text-[#0f172a]'
                }`
              }
            >
              <item.icon className="w-5 h-5" strokeWidth={2.5} />
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="mt-10">
          <p className="px-4 text-[10px] font-extrabold text-[#94a3b8] uppercase tracking-[0.15em] mb-3">System</p>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3.5 px-4 py-3 rounded-xl text-[14px] font-bold transition-all duration-200 ${
                isActive
                  ? 'bg-[#eff6ff] text-[#0d59f2]'
                  : 'text-[#475569] hover:bg-[#f1f5f9] hover:text-[#0f172a]'
              }`
            }
          >
            <Settings className="w-5 h-5" strokeWidth={2.5} />
            Settings
          </NavLink>
        </div>
      </div>
    </aside>
  );
}