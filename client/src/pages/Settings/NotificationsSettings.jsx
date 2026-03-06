import { useState, useEffect } from 'react';
import { Bell, Mail, MessageSquare, ShoppingCart, TrendingUp, CheckCircle, X } from 'lucide-react';
import apiClient from '../../utils/apiClient';

export default function NotificationsSettings({ onSave }) {
    const [settings, setSettings] = useState({
        emailNotifications: true,
        pushNotifications: true,
        orderUpdates: true,
        priceAlerts: true,
        communityMessages: true,
        weeklyReport: true,
        monthlyReport: true,
        marketplaceActivity: true,
    });

    const [editMode, setEditMode] = useState(false);
    const [tempSettings, setTempSettings] = useState(settings);
    const [loading, setLoading] = useState(false);

    // Fetch notification settings on mount
    useEffect(() => {
        const fetchNotificationSettings = async () => {
            try {
                const res = await apiClient.get('/user/notification-settings');
                const settingsData = res.data.data || res.data;
                if (settingsData && Object.keys(settingsData).length > 0) {
                    setSettings(settingsData);
                    setTempSettings(settingsData);
                }
            } catch (err) {
                console.error('Failed to fetch notification settings:', err);
            }
        };
        fetchNotificationSettings();
    }, []);

    const handleToggle = (key) => {
        setTempSettings({ ...tempSettings, [key]: !tempSettings[key] });
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const res = await apiClient.put('/user/notification-settings', tempSettings);
            
            if (res.data.success) {
                setSettings(tempSettings);
                setEditMode(false);
                if (onSave) {
                    onSave(tempSettings);
                }
            } else {
                alert(res.data.msg || 'Failed to save notification settings');
            }
        } catch (err) {
            console.error('Notification settings save error:', err);
            const errorMsg = err.response?.data?.msg || err.message || 'Failed to save notification settings';
            alert('❌ ' + errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setTempSettings(settings);
        setEditMode(false);
    };

    const currentSettings = editMode ? tempSettings : settings;

    const notificationOptions = [
        {
            key: 'emailNotifications',
            icon: Mail,
            title: 'Email Notifications',
            description: 'Receive updates via email',
            color: 'blue'
        },
        {
            key: 'pushNotifications',
            icon: Bell,
            title: 'Push Notifications',
            description: 'Receive in-app notifications',
            color: 'purple'
        },
        {
            key: 'orderUpdates',
            icon: ShoppingCart,
            title: 'Order Updates',
            description: 'Get notified on energy purchases and sales',
            color: 'green'
        },
        {
            key: 'priceAlerts',
            icon: TrendingUp,
            title: 'Price Alerts',
            description: 'Be notified when energy prices change',
            color: 'orange'
        },
        {
            key: 'communityMessages',
            icon: MessageSquare,
            title: 'Community Messages',
            description: 'Receive messages from other users',
            color: 'pink'
        },
        {
            key: 'marketplaceActivity',
            icon: ShoppingCart,
            title: 'Marketplace Activity',
            description: 'Updates on marketplace listings',
            color: 'indigo'
        },
    ];

    const reportOptions = [
        {
            key: 'weeklyReport',
            title: 'Weekly Report',
            description: 'Summary of your energy activity and earnings'
        },
        {
            key: 'monthlyReport',
            title: 'Monthly Report',
            description: 'Detailed monthly analytics and insights'
        },
    ];

    const getColorClasses = (color) => {
        const colors = {
            blue: 'bg-blue-50 text-blue-600 border-blue-100',
            purple: 'bg-purple-50 text-purple-600 border-purple-100',
            green: 'bg-green-50 text-green-600 border-green-100',
            orange: 'bg-orange-50 text-orange-600 border-orange-100',
            pink: 'bg-pink-50 text-pink-600 border-pink-100',
            indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
        };
        return colors[color] || colors.blue;
    };

    return (
        <div className="max-w-[760px]">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-[24px] font-extrabold text-[#0f172a] mb-1 tracking-tight">Notification Settings</h2>
                    <p className="text-[14px] text-[#64748b] font-medium">Manage how you receive updates and alerts</p>
                </div>
                {!editMode && (
                    <button
                        onClick={() => {
                            setEditMode(true);
                            setTempSettings(settings);
                        }}
                        className="bg-[#0d59f2] hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl transition text-[13px]"
                    >
                        Edit Settings
                    </button>
                )}
            </div>

            {/* Notification Methods */}
            <div className="bg-white rounded-3xl border border-[#e2e8f0] p-8 shadow-sm mb-6">
                <h3 className="text-[16px] font-extrabold text-[#0f172a] mb-6 flex items-center gap-2">
                    <Bell className="w-5 h-5 text-[#0d59f2]" />
                    Notification Methods
                </h3>

                <div className="space-y-4">
                    {notificationOptions.map((option) => (
                        <div key={option.key} className={`border-2 rounded-2xl p-5 transition ${getColorClasses(option.color)}`}>
                            <div className="flex items-start justify-between">
                                <div className="flex items-start gap-4">
                                    <div className={`p-3 rounded-lg bg-white border-2 ${getColorClasses(option.color)}`}>
                                        <option.icon className="w-5 h-5" strokeWidth={2.5} />
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-[15px] text-[#0f172a] mb-1">{option.title}</h4>
                                        <p className="text-[13px] font-medium text-[#64748b]">{option.description}</p>
                                    </div>
                                </div>
                                <label className="flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={currentSettings[option.key]}
                                        onChange={() => handleToggle(option.key)}
                                        disabled={!editMode}
                                        className="w-6 h-6 rounded-lg cursor-pointer"
                                    />
                                </label>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Reports Section */}
            <div className="bg-white rounded-3xl border border-[#e2e8f0] p-8 shadow-sm mb-8">
                <h3 className="text-[16px] font-extrabold text-[#0f172a] mb-6 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#0d59f2]" />
                    Reports & Summaries
                </h3>

                <div className="space-y-4">
                    {reportOptions.map((option) => (
                        <div key={option.key} className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-5 flex items-start justify-between">
                            <div>
                                <h4 className="font-extrabold text-[15px] text-[#0f172a] mb-1">{option.title}</h4>
                                <p className="text-[13px] font-medium text-[#64748b]">{option.description}</p>
                            </div>
                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={currentSettings[option.key]}
                                    onChange={() => handleToggle(option.key)}
                                    disabled={!editMode}
                                    className="w-6 h-6 rounded-lg cursor-pointer"
                                />
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            {/* Info Box */}
            <div className="bg-green-50 border border-green-100 rounded-3xl p-6 flex gap-4 items-start">
                <div className="bg-[#34d399] p-2 rounded-full flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
                <div>
                    <h4 className="font-extrabold text-green-900 text-[14px] mb-1">Privacy First</h4>
                    <p className="text-green-800 text-[13px] leading-relaxed font-medium">We respect your preferences. You can change these settings anytime, and we'll never share your contact information with third parties.</p>
                </div>
            </div>

            {/* Action Buttons */}
            {editMode && (
                <div className="flex gap-3 mt-8">
                    <button
                        onClick={handleSave}
                        disabled={loading}
                        className="flex-1 bg-[#0d59f2] hover:bg-blue-700 text-white font-extrabold py-3 rounded-xl transition text-[14px] flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        <CheckCircle className="w-5 h-5" />
                        {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                        onClick={handleCancel}
                        disabled={loading}
                        className="flex-1 bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#0f172a] font-extrabold py-3 rounded-xl transition text-[14px] flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        <X className="w-5 h-5" />
                        Cancel
                    </button>
                </div>
            )}
        </div>
    );
}
