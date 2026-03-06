import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProfileSection from './ProfileSection';
import SystemConfig from './SystemConfig';
import PaymentMethods from './PaymentMethods';
import NotificationsSettings from './NotificationsSettings';

export default function Settings() {
    const [searchParams] = useSearchParams();
    const [activeTab, setActiveTab] = useState('profile');
    const [saveStatus, setSaveStatus] = useState('');

    useEffect(() => {
        const tab = searchParams.get('tab');
        if (tab === 'notifications') {
            setActiveTab('notifications');
        }
    }, [searchParams]);

    const handleSaveSettings = () => {
        setSaveStatus('saving');
        setTimeout(() => {
            setSaveStatus('saved');
            setTimeout(() => setSaveStatus(''), 2000);
        }, 1000);
    };

    return (
        <div className="max-w-[900px] mx-auto w-full pt-2 pb-16">
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold text-[#0f172a] tracking-tight mb-2">Account Settings</h1>
                <p className="text-[14px] text-[#64748b] font-medium">Manage your profile, energy system, and preferences.</p>
            </div>

            <div className="border-b border-[#e2e8f0] mb-8">
                <nav className="flex gap-8 text-[14px] font-bold">
                    <button 
                        onClick={() => setActiveTab('profile')}
                        className={`pb-4 transition ${activeTab === 'profile' ? 'text-[#0d59f2] border-b-[3px] border-[#0d59f2]' : 'text-[#64748b] hover:text-[#0f172a]'}`}
                    >
                        Profile
                    </button>
                    <button 
                        onClick={() => setActiveTab('energy')}
                        className={`pb-4 transition ${activeTab === 'energy' ? 'text-[#0d59f2] border-b-[3px] border-[#0d59f2]' : 'text-[#64748b] hover:text-[#0f172a]'}`}
                    >
                        Energy System
                    </button>
                    <button 
                        onClick={() => setActiveTab('payment')}
                        className={`pb-4 transition ${activeTab === 'payment' ? 'text-[#0d59f2] border-b-[3px] border-[#0d59f2]' : 'text-[#64748b] hover:text-[#0f172a]'}`}
                    >
                        Payment Methods
                    </button>
                    <button 
                        onClick={() => setActiveTab('notifications')}
                        className={`pb-4 transition ${activeTab === 'notifications' ? 'text-[#0d59f2] border-b-[3px] border-[#0d59f2]' : 'text-[#64748b] hover:text-[#0f172a]'}`}
                    >
                        Notifications
                    </button>
                </nav>
            </div>

            {/* Status Message */}
            {saveStatus && (
                <div className={`mb-6 p-4 rounded-xl font-bold text-sm transition ${saveStatus === 'saving' ? 'bg-blue-50 text-blue-700' : 'bg-green-50 text-green-700'}`}>
                    {saveStatus === 'saving' ? '💾 Saving changes...' : '✓ Changes saved successfully!'}
                </div>
            )}

            {activeTab === 'profile' && <ProfileSection onSave={handleSaveSettings} />}
            {activeTab === 'energy' && <SystemConfig onSave={handleSaveSettings} />}
            {activeTab === 'payment' && <PaymentMethods onSave={handleSaveSettings} />}
            {activeTab === 'notifications' && <NotificationsSettings onSave={handleSaveSettings} />}
        </div>
    );
}
