import { useState, useEffect } from 'react';
import { Camera, Check, X } from 'lucide-react';
import apiClient from '../../utils/apiClient';

export default function ProfileSection({ onSave }) {
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [profileData, setProfileData] = useState({
        name: 'Alex Rivers',
        email: 'a.rivers@echogrid.io',
        phone: '+1 (555) 0123-4567',
        location: 'San Francisco, CA',
        bio: 'Climate advocate and solar energy enthusiast',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d'
    });

    const [tempData, setTempData] = useState(profileData);

    // Fetch profile data on mount
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await apiClient.get('/user/profile');
                if (res.data && (res.data.data || res.data)) {
                    const userData = res.data.data || res.data;
                    setProfileData({
                        name: userData.name || '',
                        email: userData.email || '',
                        phone: userData.phoneNumber || '',
                        location: userData.location || '',
                        bio: userData.bio || '',
                        avatar: userData.profilePicture || 'https://i.pravatar.cc/150?u=a042581f4e29026704d'
                    });
                }
            } catch (err) {
                console.error('Failed to fetch profile:', err);
            }
        };
        fetchProfile();
    }, []);

    const handleEdit = () => {
        setIsEditing(true);
        setTempData(profileData);
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('authToken');
            
            if (!token) {
                alert('❌ Authentication required. Please login again.');
                setLoading(false);
                return;
            }

            const config = {
                headers: { 
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            };

            console.log('🔄 Saving profile to:', 'http://localhost:5000/user/profile/update-complete');
            console.log('📦 Payload:', {
                name: tempData.name,
                email: tempData.email,
                phoneNumber: tempData.phone,
                location: tempData.location,
                bio: tempData.bio
            });

            const res = await axios.put('http://localhost:5000/user/profile/update-complete', {
                name: tempData.name,
                email: tempData.email,
                phoneNumber: tempData.phone,
                location: tempData.location,
                bio: tempData.bio,
                profilePicture: tempData.avatar
            }, config);
            
            console.log('✅ Response:', res.data);
            
            if (res.data.success || res.data.msg === 'Profile updated successfully') {
                setProfileData(tempData);
                setIsEditing(false);
                alert('✅ Profile saved successfully!');
                onSave && onSave();
            } else {
                alert(res.data.msg || 'Failed to save profile');
            }
        } catch (err) {
            console.error('❌ Profile save error:', {
                status: err.response?.status,
                statusText: err.response?.statusText,
                message: err.message,
                data: err.response?.data
            });
            
            let errorMsg = 'Failed to save profile';
            
            if (err.response?.status === 404) {
                errorMsg = '❌ API endpoint not found. Make sure the server is running on port 5000.';
            } else if (err.response?.status === 401) {
                errorMsg = '❌ Authentication failed. Please login again.';
            } else if (err.response?.status === 400) {
                errorMsg = `❌ ${err.response?.data?.msg || err.response?.data?.errors?.[0] || 'Invalid data provided'}`;
            } else if (err.response?.status === 500) {
                errorMsg = '❌ Server error. Please try again later.';
            } else if (err.code === 'ERR_NETWORK') {
                errorMsg = '❌ Network error. Cannot connect to server. Make sure it\'s running on http://localhost:5000';
            } else {
                errorMsg = '❌ ' + (err.response?.data?.msg || err.message || 'Failed to save profile');
            }
            
            alert(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        setTempData(profileData);
    };

    const handlePhotoUpload = (e) => {
        const file = e.target.files?.[0];
        if (file && file.size <= 800000) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setTempData({ ...tempData, avatar: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleInputChange = (field, value) => {
        setTempData({ ...tempData, [field]: value });
    };

    return (
        <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-extrabold text-[#0f172a] tracking-tight">Personal Information</h2>
                {!isEditing && (
                    <button 
                        onClick={handleEdit}
                        className="text-[#0d59f2] text-[13px] font-bold hover:underline transition"
                    >
                        Edit Profile
                    </button>
                )}
            </div>

            <div className="bg-white rounded-3xl border border-[#e2e8f0] p-8 shadow-sm">
                {!isEditing ? (
                    // View Mode
                    <div className="flex items-start gap-12">
                        <div className="flex flex-col items-center shrink-0">
                            <div className="w-[100px] h-[100px] rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 relative overflow-hidden mb-4 border-4 border-white shadow-lg">
                                <img src={profileData.avatar} alt="Profile" className="w-full h-full object-cover" />
                            </div>
                            <h3 className="font-extrabold text-[#0f172a] text-[16px] text-center">{profileData.name}</h3>
                            <p className="text-[12px] text-[#64748b] font-medium mt-1 text-center max-w-[140px]">{profileData.bio}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-y-8 gap-x-12 flex-1 pt-2">
                            <div>
                                <p className="text-[10px] font-extrabold text-[#94a3b8] uppercase tracking-[0.1em] mb-2">Email Address</p>
                                <p className="font-bold text-[#0f172a] text-[14px]">{profileData.email}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-extrabold text-[#94a3b8] uppercase tracking-[0.1em] mb-2">Phone Number</p>
                                <p className="font-bold text-[#0f172a] text-[14px]">{profileData.phone}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-extrabold text-[#94a3b8] uppercase tracking-[0.1em] mb-2">Location</p>
                                <p className="font-bold text-[#0f172a] text-[14px]">{profileData.location}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-extrabold text-[#94a3b8] uppercase tracking-[0.1em] mb-2">Member Since</p>
                                <p className="font-bold text-[#0f172a] text-[14px]">Jan 15, 2024</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    // Edit Mode
                    <div className="space-y-6">
                        {/* Photo Upload */}
                        <div className="flex items-start gap-6">
                            <div className="flex flex-col items-center">
                                <div className="w-[100px] h-[100px] rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 relative overflow-hidden mb-3 border-4 border-[#e2e8f0]">
                                    <img src={tempData.avatar} alt="Profile" className="w-full h-full object-cover" />
                                    <label className="absolute bottom-0 right-0 w-10 h-10 bg-[#0d59f2] rounded-full border-2 border-white flex items-center justify-center text-white cursor-pointer hover:bg-blue-700 transition shadow-lg">
                                        <Camera className="w-5 h-5" />
                                        <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                                    </label>
                                </div>
                                <p className="text-[10px] text-[#94a3b8] font-bold uppercase tracking-wider mt-2">JPG or PNG. Max 800KB</p>
                            </div>

                            <div className="flex-1 space-y-4">
                                {/* Name */}
                                <div>
                                    <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        value={tempData.name}
                                        onChange={(e) => handleInputChange('name', e.target.value)}
                                        className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold text-[#0f172a] focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white"
                                    />
                                </div>

                                {/* Bio */}
                                <div>
                                    <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Bio</label>
                                    <textarea
                                        value={tempData.bio}
                                        onChange={(e) => handleInputChange('bio', e.target.value)}
                                        rows="2"
                                        className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-medium text-[#0f172a] focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white resize-none"
                                        placeholder="Tell us about yourself..."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="border-t border-[#f1f5f9] pt-6">
                            <h3 className="text-[13px] font-extrabold text-[#0f172a] uppercase tracking-wider mb-4">Contact Information</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        value={tempData.email}
                                        onChange={(e) => handleInputChange('email', e.target.value)}
                                        className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold text-[#0f172a] focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        value={tempData.phone}
                                        onChange={(e) => handleInputChange('phone', e.target.value)}
                                        className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold text-[#0f172a] focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white"
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="text-[11px] font-extrabold text-[#334155] uppercase tracking-wider block mb-2">Location</label>
                                    <input
                                        type="text"
                                        value={tempData.location}
                                        onChange={(e) => handleInputChange('location', e.target.value)}
                                        className="w-full border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-[14px] font-bold text-[#0f172a] focus:ring-2 focus:ring-[#0d59f2]/20 focus:border-[#0d59f2] outline-none transition bg-white"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-end gap-3 pt-4 border-t border-[#f1f5f9]">
                            <button
                                onClick={handleCancel}
                                disabled={loading}
                                className="px-6 py-3 rounded-xl border-2 border-[#e2e8f0] text-[#475569] font-bold text-[13px] hover:bg-[#f8fafc] transition flex items-center gap-2 disabled:opacity-50"
                            >
                                <X className="w-4 h-4" /> Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={loading}
                                className="px-6 py-3 rounded-xl bg-[#0d59f2] text-white font-bold text-[13px] hover:bg-blue-700 shadow-md shadow-blue-500/20 transition flex items-center gap-2 disabled:opacity-50"
                            >
                                <Check className="w-4 h-4" /> {loading ? 'Saving...' : 'Save Profile'}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
