import { createContext, useState, useEffect } from 'react';
import apiClient from '../utils/apiClient';

export const AuthContext = createContext();

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch full user profile from API
  const fetchUserProfile = async (token) => {
    try {
      const res = await apiClient.get('/user/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      return res.data;
    } catch (err) {
      console.error('Error fetching profile:', err);
      return null;
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
      setUser(storedUser);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const res = await apiClient.post('/auth/login', { email, password });
      const token = res.data.token;
      
      // Store initial user data
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      // Fetch full profile asynchronously
      const fullProfile = await fetchUserProfile(token);
      if (fullProfile) {
        localStorage.setItem('user', JSON.stringify(fullProfile));
        setUser(fullProfile);
      }
      
      return { success: true };
    } catch (err) {
      return { success: false, msg: err.response?.data?.msg || 'Login failed' };
    }
  };

  const register = async (name, email, password, role) => {
    try {
      const res = await apiClient.post('/auth/register', { 
        name, 
        email, 
        password, 
        role 
      });
      const token = res.data.token;
      
      // Store initial user data with avatar
      localStorage.setItem('authToken', token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      
      // Fetch full profile asynchronously to ensure complete data
      const fullProfile = await fetchUserProfile(token);
      if (fullProfile) {
        localStorage.setItem('user', JSON.stringify(fullProfile));
        setUser(fullProfile);
      }
      
      return { success: true };
    } catch (err) {
      return { success: false, msg: err.response?.data?.msg || 'Registration failed' };
    }
  };

  const updateUser = (updatedData) => {
    const newUserData = { ...user, ...updatedData };
    setUser(newUserData);
    localStorage.setItem('user', JSON.stringify(newUserData));
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};