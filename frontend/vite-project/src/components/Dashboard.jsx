// src/components/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import CustomerForm from './CustomerForm';
import CustomerList from './CustomerList';
import { useNavigate } from 'react-router-dom';
import API from '../api/api';

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ total: 0 });

  useEffect(() => {
    // Fetch current user info
    const fetchUser = async () => {
      try {
        const res = await API.get('/auth/me');
        setUser(res.data);
      } catch (err) {
        console.error('Failed to fetch user', err);
      }
    };
    
    fetchUser();
    
    // Listen for customer changes to update stats
    const updateStats = async () => {
      try {
        const res = await API.get('/customers');
        setStats({ total: res.data.length });
      } catch (err) {
        console.error('Failed to fetch stats');
      }
    };
    
    updateStats();
    window.addEventListener('customer_changed', updateStats);
    return () => window.removeEventListener('customer_changed', updateStats);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-green-700 text-white flex flex-col">
        <div className="p-6 text-center border-b border-green-600">
          <h1 className="text-2xl font-bold">CRM Panel</h1>
          {user && (
            <div className="mt-3 text-sm">
              <p className="font-medium">{user.name}</p>
              <p className="text-green-200 text-xs">{user.email}</p>
              <span className="inline-block mt-2 px-2 py-1 bg-green-500 rounded text-xs uppercase">
                {user.role}
              </span>
            </div>
          )}
        </div>
        <nav className="flex-1 p-4">
          <ul className="space-y-4">
            <li>
              <button className="w-full text-left px-4 py-2 rounded bg-green-600 font-medium">
                📊 Dashboard
              </button>
            </li>
            <li>
              <div className="px-4 py-2 text-sm text-green-200">
                <p className="font-semibold text-white mb-1">Statistics</p>
                <p>Total Customers: <span className="font-bold text-white">{stats.total}</span></p>
              </div>
            </li>
          </ul>
        </nav>
        <div className="p-4 border-t border-green-600">
          <button
            onClick={handleLogout}
            className="w-full bg-white text-green-700 font-semibold px-4 py-2 rounded hover:bg-gray-200 transition-colors"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Customer Management</h1>
          <p className="text-gray-600 mt-1">Manage your customer relationships efficiently</p>
        </div>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">➕ Add New Customer</h2>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <CustomerForm />
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-gray-700">📋 Customer List</h2>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <CustomerList />
          </div>
        </section>
      </main>
    </div>
  );
}
