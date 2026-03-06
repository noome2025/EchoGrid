import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Bell, Search } from 'lucide-react';
import apiClient from '../utils/apiClient';

export default function Header() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [meter, setMeter] = useState({ generatedKWh: 0, consumedKWh: 0 });

  useEffect(() => {
    const fetchMeter = async () => {
      try {
        const res = await apiClient.get('/meter/live');
        if (res.data.success && res.data.data) setMeter(res.data.data);
      } catch (err) { console.error(err); }
    };
    fetchMeter();
    const interval = setInterval(fetchMeter, 5000);
    return () => clearInterval(interval);
  }, []);

  // Use user's profile picture or generate default
  const avatarUrl = user?.profilePicture || `https://i.pravatar.cc/150?u=${encodeURIComponent(user?.email || 'user')}`;

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex-1 max-w-md relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input 
          type="text" 
          placeholder="Find neighbors..." 
          className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-sm font-medium text-gray-600">
           <span onClick={() => navigate('/grid-status')} className="hover:text-gray-900 cursor-pointer transition">My Grid</span>
           <span onClick={() => navigate('/marketplace')} className="hover:text-gray-900 cursor-pointer transition">Community</span>
        </div>

        <div className="flex items-center gap-3 border-l pl-6 border-gray-200">
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md"><span className="hover:text-gray-900 cursor-pointer" onClick={() => navigate('/live-generation')}>Live Gen: <span className="font-bold text-green-600">{meter.generatedKWh} kW</span></span></span>
            <button onClick={() => navigate('/settings?tab=notifications')} className="p-2 text-gray-400 hover:text-gray-600 bg-gray-50 rounded-full transition">
            <Bell className="w-5 h-5" />
            </button>
            <button onClick={() => navigate('/settings?tab=profile')} className="w-8 h-8 rounded-full border-2 border-primary/20 overflow-hidden hover:border-primary/40 transition cursor-pointer hover:shadow-md">
                <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" />
            </button>
        </div>
            </div>
        </div>
      </div>
    </header>
  );
}