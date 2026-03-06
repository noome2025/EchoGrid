import { useState, useEffect } from 'react';
import { Info, Check, X, Plus, Trash2 } from 'lucide-react';
import apiClient from '../../utils/apiClient';

export default function SystemConfig({ onSave }) {
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [systemData, setSystemData] = useState({
        inverter: { brand: 'SolarEdge Technologies', model: 'SE10000H-US', serial: 'SN-829910-X2' },
        battery: { brand: 'Tesla Powerwall', model: 'Powerwall 2', capacity: '13.5 kWh', serial: 'PW-202401-X1' },
        panels: [
            { brand: 'SunPower', model: 'SPR-A435-COM', quantity: '20', serial: 'SP-2024-001' }
        ],
        gridSettings: { priceLimit: '₹6.00', autoSharing: true, smartOptimization: false }
    });

    const [tempData, setTempData] = useState(systemData);
    const [newPanel, setNewPanel] = useState({ brand: '', model: '', quantity: '', serial: '' });

    // Fetch system config on mount
    useEffect(() => {
        const fetchSystemConfig = async () => {
            try {
                const res = await apiClient.get('/user/system-config');
                const configData = res.data.data || res.data;
                if (configData && Object.keys(configData).length > 0) {
                    setSystemData(configData);
                    setTempData(configData);
                }
            } catch (err) {
                console.error('Failed to fetch system config:', err);
            }
        };
        fetchSystemConfig();
    }, []);

    const handleEdit = () => {
        setIsEditing(true);
        setTempData(JSON.parse(JSON.stringify(systemData)));
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const res = await apiClient.put('/user/system-config', {
                inverter: tempData.inverter,
                battery: tempData.battery,
                solarPanels: tempData.panels,
                gridSettings: tempData.gridSettings
            });
            
            if (res.data.success) {
                setSystemData(JSON.parse(JSON.stringify(tempData)));
                setIsEditing(false);
                onSave && onSave();
            } else {
                alert(res.data.msg || 'Failed to save system config');
            }
        } catch (err) {
            console.error('System config save error:', err);
            const errorMsg = err.response?.data?.msg || err.message || 'Failed to save system config';
            alert('❌ ' + errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        setNewPanel({ brand: '', model: '', quantity: '', serial: '' });
    };

    const handleAddPanel = () => {
        if (newPanel.brand && newPanel.model && newPanel.quantity) {
            const panels = tempData.panels || [];
            setTempData({
                ...tempData,
                panels: [...panels, newPanel]
            });
            setNewPanel({ brand: '', model: '', quantity: '', serial: '' });
        }
    };

    const handleRemovePanel = (index) => {
        setTempData({
            ...tempData,
            panels: tempData.panels.filter((_, i) => i !== index)
        });
    };

    const handleDataChange = (section, field, value) => {
        if (section === 'gridSettings') {
            setTempData({
                ...tempData,
                gridSettings: { ...tempData.gridSettings, [field]: value }
            });
        } else {
            setTempData({
                ...tempData,
                [section]: { ...tempData[section], [field]: value }
            });
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-extrabold text-[#0f172a] tracking-tight">Energy System Configuration</h2>
                {!isEditing && (
                    <button 
                        onClick={handleEdit}
                        className="text-[#0d59f2] text-[13px] font-bold hover:underline transition"
                    >
                        Edit System
                    </button>
                )}
            </div>

            {/* INVERTER SECTION */}
            <div className="bg-white rounded-3xl border border-[#e2e8f0] shadow-sm overflow-hidden mb-6">
                <div className="px-6 py-5 border-b border-[#e2e8f0] flex items-center gap-2.5 font-extrabold text-[#0f172a] bg-[#f8fafc]">
                    <div className="bg-[#eff6ff] p-1.5 rounded-lg text-[#0d59f2]">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
                    </div>
                    Inverter Hardware
                </div>
                <div className="p-7 space-y-4">
                    {!isEditing ? (
                        <div className="grid grid-cols-3 gap-6">
                            <div>
                                <p className="text-[11px] font-extrabold text-[#94a3b8] uppercase tracking-wider mb-1.5">Brand</p>
                                <p className="text-[14px] font-bold text-[#0f172a]">{systemData.inverter.brand}</p>
                            </div>
                            <div>
                                <p className="text-[11px] font-extrabold text-[#94a3b8] uppercase tracking-wider mb-1.5">Model</p>
                                <p className="text-[14px] font-bold text-[#0f172a]">{systemData.inverter.model}</p>
                            </div>
                            <div>
                                <p className="text-[11px] font-extrabold text-[#94a3b8] uppercase tracking-wider mb-1.5">Serial Number</p>
                                <p className="text-[14px] font-bold text-[#0f172a]">{systemData.inverter.serial}</p>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Brand</label>
                                <input
                                    type="text"
                                    value={tempData.inverter.brand}
                                    onChange={(e) => handleDataChange('inverter', 'brand', e.target.value)}
                                    className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Model</label>
                                <input
                                    type="text"
                                    value={tempData.inverter.model}
                                    onChange={(e) => handleDataChange('inverter', 'model', e.target.value)}
                                    className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Serial Number</label>
                                <input
                                    type="text"
                                    value={tempData.inverter.serial}
                                    onChange={(e) => handleDataChange('inverter', 'serial', e.target.value)}
                                    className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* BATTERY SECTION */}
            <div className="bg-white rounded-3xl border border-[#e2e8f0] shadow-sm overflow-hidden mb-6">
                <div className="px-6 py-5 border-b border-[#e2e8f0] flex items-center gap-2.5 font-extrabold text-[#0f172a] bg-[#f8fafc]">
                    <div className="bg-[#eff6ff] p-1.5 rounded-lg text-[#0d59f2]">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="13" width="18" height="8"></rect><path d="M23 9v-2a2 2 0 0 0-2-2h-1V4a2 2 0 0 0-2-2"></path><rect x="5" y="16" width="2" height="2"></rect></svg>
                    </div>
                    Battery Storage
                </div>
                <div className="p-7 space-y-4">
                    {!isEditing ? (
                        <div className="grid grid-cols-4 gap-6">
                            <div>
                                <p className="text-[11px] font-extrabold text-[#94a3b8] uppercase tracking-wider mb-1.5">Brand</p>
                                <p className="text-[14px] font-bold text-[#0f172a]">{systemData.battery.brand}</p>
                            </div>
                            <div>
                                <p className="text-[11px] font-extrabold text-[#94a3b8] uppercase tracking-wider mb-1.5">Model</p>
                                <p className="text-[14px] font-bold text-[#0f172a]">{systemData.battery.model}</p>
                            </div>
                            <div>
                                <p className="text-[11px] font-extrabold text-[#94a3b8] uppercase tracking-wider mb-1.5">Capacity</p>
                                <p className="text-[14px] font-bold text-[#0f172a]">{systemData.battery.capacity}</p>
                            </div>
                            <div>
                                <p className="text-[11px] font-extrabold text-[#94a3b8] uppercase tracking-wider mb-1.5">Serial Number</p>
                                <p className="text-[14px] font-bold text-[#0f172a]">{systemData.battery.serial}</p>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-4 gap-4">
                            <div>
                                <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Brand</label>
                                <input
                                    type="text"
                                    value={tempData.battery.brand}
                                    onChange={(e) => handleDataChange('battery', 'brand', e.target.value)}
                                    className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Model</label>
                                <input
                                    type="text"
                                    value={tempData.battery.model}
                                    onChange={(e) => handleDataChange('battery', 'model', e.target.value)}
                                    className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Capacity</label>
                                <input
                                    type="text"
                                    value={tempData.battery.capacity}
                                    onChange={(e) => handleDataChange('battery', 'capacity', e.target.value)}
                                    className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Serial Number</label>
                                <input
                                    type="text"
                                    value={tempData.battery.serial}
                                    onChange={(e) => handleDataChange('battery', 'serial', e.target.value)}
                                    className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* SOLAR PANELS SECTION */}
            <div className="bg-white rounded-3xl border border-[#e2e8f0] shadow-sm overflow-hidden mb-6">
                <div className="px-6 py-5 border-b border-[#e2e8f0] flex items-center gap-2.5 font-extrabold text-[#0f172a] bg-[#f8fafc]">
                    <div className="bg-[#eff6ff] p-1.5 rounded-lg text-[#0d59f2]">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7 12 2"></polygon></svg>
                    </div>
                    Solar Panels
                </div>
                <div className="p-7 space-y-4">
                    {!isEditing ? (
                        <div className="space-y-3">
                            {(systemData.panels || []).map((panel, idx) => (
                                <div key={idx} className="grid grid-cols-4 gap-6 p-4 bg-[#f8fafc] rounded-xl">
                                    <div>
                                        <p className="text-[10px] font-extrabold text-[#94a3b8] uppercase tracking-wider mb-1">Brand</p>
                                        <p className="text-[13px] font-bold text-[#0f172a]">{panel.brand}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-extrabold text-[#94a3b8] uppercase tracking-wider mb-1">Model</p>
                                        <p className="text-[13px] font-bold text-[#0f172a]">{panel.model}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-extrabold text-[#94a3b8] uppercase tracking-wider mb-1">Quantity</p>
                                        <p className="text-[13px] font-bold text-[#0f172a]">{panel.quantity} units</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-extrabold text-[#94a3b8] uppercase tracking-wider mb-1">Serial</p>
                                        <p className="text-[13px] font-bold text-[#0f172a]">{panel.serial}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {(tempData.panels || []).map((panel, idx) => (
                                <div key={idx} className="grid grid-cols-4 gap-3 p-4 bg-[#f8fafc] rounded-xl relative">
                                    <input
                                        type="text"
                                        value={panel.brand}
                                        placeholder="Brand"
                                        className="border-2 border-[#e2e8f0] rounded-lg px-3 py-2 text-[13px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition"
                                        readOnly
                                    />
                                    <input
                                        type="text"
                                        value={panel.model}
                                        placeholder="Model"
                                        className="border-2 border-[#e2e8f0] rounded-lg px-3 py-2 text-[13px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition"
                                        readOnly
                                    />
                                    <input
                                        type="text"
                                        value={panel.quantity}
                                        placeholder="Quantity"
                                        className="border-2 border-[#e2e8f0] rounded-lg px-3 py-2 text-[13px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition"
                                        readOnly
                                    />
                                    <div className="flex gap-2 items-center">
                                        <input
                                            type="text"
                                            value={panel.serial}
                                            placeholder="Serial"
                                            className="flex-1 border-2 border-[#e2e8f0] rounded-lg px-3 py-2 text-[13px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition"
                                            readOnly
                                        />
                                        <button
                                            onClick={() => handleRemovePanel(idx)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {/* Add New Panel */}
                            <div className="grid grid-cols-4 gap-3 p-4 bg-blue-50 border-2 border-dashed border-[#0d59f2]/30 rounded-xl">
                                <input
                                    type="text"
                                    value={newPanel.brand}
                                    onChange={(e) => setNewPanel({ ...newPanel, brand: e.target.value })}
                                    placeholder="Brand"
                                    className="border-2 border-[#e2e8f0] rounded-lg px-3 py-2 text-[13px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white"
                                />
                                <input
                                    type="text"
                                    value={newPanel.model}
                                    onChange={(e) => setNewPanel({ ...newPanel, model: e.target.value })}
                                    placeholder="Model"
                                    className="border-2 border-[#e2e8f0] rounded-lg px-3 py-2 text-[13px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white"
                                />
                                <input
                                    type="number"
                                    value={newPanel.quantity}
                                    onChange={(e) => setNewPanel({ ...newPanel, quantity: e.target.value })}
                                    placeholder="Quantity"
                                    className="border-2 border-[#e2e8f0] rounded-lg px-3 py-2 text-[13px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white"
                                />
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={newPanel.serial}
                                        onChange={(e) => setNewPanel({ ...newPanel, serial: e.target.value })}
                                        placeholder="Serial"
                                        className="flex-1 border-2 border-[#e2e8f0] rounded-lg px-3 py-2 text-[13px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white"
                                    />
                                    <button
                                        onClick={handleAddPanel}
                                        className="p-2 bg-[#0d59f2] text-white hover:bg-blue-700 rounded-lg transition flex items-center gap-1 font-bold text-[12px] px-3"
                                    >
                                        <Plus className="w-4 h-4" /> Add
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* GRID SETTINGS */}
            <div className="bg-white rounded-3xl border border-[#e2e8f0] shadow-sm overflow-hidden mb-6">
                <div className="px-6 py-5 border-b border-[#e2e8f0] flex items-center gap-2.5 font-extrabold text-[#0f172a] bg-[#f8fafc]">
                    <div className="bg-[#eff6ff] p-1.5 rounded-lg text-[#0d59f2]">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>
                    </div>
                    Grid Settings & Preferences
                </div>
                <div className="p-7 space-y-6">
                    {!isEditing ? (
                        <div className="space-y-5">
                            <div>
                                <p className="text-[11px] font-extrabold text-[#94a3b8] uppercase tracking-wider mb-2">Price Limit per kWh</p>
                                <p className="text-[16px] font-bold text-[#0d59f2]">{systemData.gridSettings.priceLimit}</p>
                                <p className="text-[12px] text-[#64748b] font-medium mt-1">System optimizes when grid price exceeds limit</p>
                            </div>
                            <div className="border-t border-[#f1f5f9] pt-5">
                                <div className="flex items-center justify-between p-4 bg-[#f8fafc] rounded-xl">
                                    <div>
                                        <h4 className="font-extrabold text-[#0f172a] text-[14px] mb-1">Auto-Sharing Enabled</h4>
                                        <p className="text-[12px] text-[#64748b] font-medium">Contribute excess energy to community grid</p>
                                    </div>
                                    <div className={`w-12 h-6 rounded-full relative cursor-pointer shadow-inner ${systemData.gridSettings.autoSharing ? 'bg-[#0d59f2]' : 'bg-[#cbd5e1]'}`}>
                                        <div className={`w-4 h-4 bg-white rounded-full absolute top-[4px] shadow-sm ${systemData.gridSettings.autoSharing ? 'right-[4px]' : 'left-[4px]'}`}></div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center justify-between p-4 bg-[#f8fafc] rounded-xl opacity-60">
                                    <div>
                                        <h4 className="font-extrabold text-[#0f172a] text-[14px] mb-1">Smart Optimization</h4>
                                        <p className="text-[12px] text-[#64748b] font-medium">AI predicts usage and optimizes charging</p>
                                    </div>
                                    <div className="w-12 h-6 bg-[#cbd5e1] rounded-full relative cursor-pointer shadow-inner">
                                        <div className="w-4 h-4 bg-white rounded-full absolute top-[4px] left-[4px] shadow-sm"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-5">
                            <div>
                                <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Price Limit per kWh</label>
                                <input
                                    type="text"
                                    value={tempData.gridSettings.priceLimit}
                                    onChange={(e) => handleDataChange('gridSettings', 'priceLimit', e.target.value)}
                                    className="w-full max-w-[200px] border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition"
                                />
                                <p className="text-[12px] text-[#64748b] font-medium mt-2">System optimizes when grid price exceeds limit</p>
                            </div>
                            <div className="border-t border-[#f1f5f9] pt-5">
                                <button
                                    onClick={() => handleDataChange('gridSettings', 'autoSharing', !tempData.gridSettings.autoSharing)}
                                    className="w-full flex items-center justify-between p-4 bg-[#f8fafc] hover:bg-blue-50 rounded-xl transition"
                                >
                                    <div>
                                        <h4 className="font-extrabold text-[#0f172a] text-[14px] mb-1">Auto-Sharing</h4>
                                        <p className="text-[12px] text-[#64748b] font-medium">Contribute excess energy to community grid</p>
                                    </div>
                                    <div className={`w-12 h-6 rounded-full relative shadow-inner ${tempData.gridSettings.autoSharing ? 'bg-[#0d59f2]' : 'bg-[#cbd5e1]'}`}>
                                        <div className={`w-4 h-4 bg-white rounded-full absolute top-[4px] shadow-sm ${tempData.gridSettings.autoSharing ? 'right-[4px]' : 'left-[4px]'}`}></div>
                                    </div>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Save/Cancel Buttons */}
            {isEditing && (
                <div className="flex justify-end gap-3 mb-8">
                    <button
                        onClick={handleCancel}
                        disabled={loading}
                        className="px-6 py-3 rounded-xl border-2 border-[#e2e8f0] text-[#475569] font-bold text-[13px] hover:bg-[#f8fafc] transition flex items-center gap-2 disabled:opacity-50"
                    >
                        <X className="w-4 h-4" /> Discard Changes
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={loading}
                        className="px-6 py-3 rounded-xl bg-[#0d59f2] text-white font-bold text-[13px] hover:bg-blue-700 shadow-md shadow-blue-500/20 transition flex items-center gap-2 disabled:opacity-50"
                    >
                        <Check className="w-4 h-4" /> {loading ? 'Saving...' : 'Save Settings'}
                    </button>
                </div>
            )}

            <div className="bg-[#f0f5ff] border border-[#e0e7ff] rounded-2xl p-5 flex items-start gap-4">
                <div className="bg-[#0d59f2] p-1.5 rounded-full text-white mt-0.5"><Info className="w-4 h-4" strokeWidth={2.5} /></div>
                <div>
                    <h4 className="font-extrabold text-[#0d59f2] text-[13px] mb-1">System Configuration Note</h4>
                    <p className="text-[13px] text-[#475569] leading-relaxed font-medium">Your energy system configuration helps optimize energy distribution and pricing. All changes are automatically synced with your grid dashboard. Hardware information is used for warranty and performance tracking.</p>
                </div>
            </div>
        </div>
    );
}
