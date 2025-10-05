// src/components/CustomerList.jsx
import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const load = async () => {
    setLoading(true);
    try {
      const res = await API.get('/customers');
      setCustomers(res.data || []);
    } catch (err) {
      alert('Failed to load customers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const handler = () => load();
    window.addEventListener('customer_changed', handler);
    return () => window.removeEventListener('customer_changed', handler);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this customer?')) return;
    try {
      await API.delete(`/customers/${id}`);
      setCustomers((prev) => prev.filter((c) => c._id !== id));
    } catch {
      alert('Delete failed');
    }
  };

  const startEdit = (customer) => {
    setEditingId(customer._id);
    setEditForm({ ...customer });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const saveEdit = async (id) => {
    try {
      const res = await API.put(`/customers/${id}`, editForm);
      setCustomers((prev) => prev.map((c) => (c._id === id ? res.data : c)));
      setEditingId(null);
      setEditForm({});
    } catch (err) {
      alert('Update failed');
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Company</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Notes</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {loading ? (
            <tr><td colSpan="6" className="p-6 text-center">Loading...</td></tr>
          ) : customers.length === 0 ? (
            <tr><td colSpan="6" className="p-6 text-center text-gray-500">No customers yet</td></tr>
          ) : (
            customers.map((c) => (
              <tr key={c._id} className={editingId === c._id ? 'bg-green-50' : ''}>
                {editingId === c._id ? (
                  // Edit mode
                  <>
                    <td className="px-6 py-4">
                      <input
                        name="name"
                        value={editForm.name || ''}
                        onChange={handleEditChange}
                        className="w-full p-1 border rounded"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <input
                        name="company"
                        value={editForm.company || ''}
                        onChange={handleEditChange}
                        className="w-full p-1 border rounded"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <input
                        name="email"
                        value={editForm.email || ''}
                        onChange={handleEditChange}
                        className="w-full p-1 border rounded"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <input
                        name="phone"
                        value={editForm.phone || ''}
                        onChange={handleEditChange}
                        className="w-full p-1 border rounded"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <input
                        name="notes"
                        value={editForm.notes || ''}
                        onChange={handleEditChange}
                        className="w-full p-1 border rounded"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap space-x-2">
                      <button
                        className="text-green-600 hover:underline font-medium"
                        onClick={() => saveEdit(c._id)}
                      >
                        Save
                      </button>
                      <button
                        className="text-gray-600 hover:underline"
                        onClick={cancelEdit}
                      >
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  // View mode
                  <>
                    <td className="px-6 py-4 whitespace-nowrap">{c.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{c.company || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{c.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{c.phone || '-'}</td>
                    <td className="px-6 py-4 max-w-xs truncate">{c.notes || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap space-x-2">
                      <button
                        className="text-green-600 hover:underline font-medium"
                        onClick={() => startEdit(c)}
                      >
                        Edit
                      </button>
                      <button
                        className="text-red-600 hover:underline font-medium"
                        onClick={() => handleDelete(c._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
