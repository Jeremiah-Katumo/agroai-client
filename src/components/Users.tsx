import React, { useState } from 'react';
import { Users as UsersIcon, UserPlus, MoreVertical, Shield, Mail, Calendar, Edit3, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { UserRole } from '../types';

interface UserData {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  joined: string;
  status: 'active' | 'inactive';
}

const MOCK_USERS: UserData[] = [
  { id: 'u1', name: 'Jeremiah Kurwah', email: 'jeremiah@agroai.com', role: 'admin', joined: '2024-01-15', status: 'active' },
  { id: 'u2', name: 'Sarah Miller', email: 'sarah@farm.com', role: 'farmer', joined: '2024-02-10', status: 'active' },
  { id: 'u3', name: 'Mike Tech', email: 'mike@agroai.com', role: 'technician', joined: '2024-03-05', status: 'active' },
  { id: 'u4', name: 'Agro Supplies Co.', email: 'sales@agrosupplies.com', role: 'vendor', joined: '2024-01-20', status: 'active' },
  { id: 'u5', name: 'David Wilson', email: 'david@gmail.com', role: 'customer', joined: '2024-04-12', status: 'inactive' },
];

export const UsersView = () => {
  const [users, setUsers] = useState<UserData[]>(MOCK_USERS);
  const [editingUser, setEditingUser] = useState<UserData | null>(null);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    setUsers(users.map(u => u.id === editingUser.id ? editingUser : u));
    setEditingUser(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">User Management</h2>
          <p className="text-slate-500">Manage platform access, roles, and user permissions</p>
        </div>
        <button className="px-6 py-3 bg-agro-green text-white rounded-2xl font-bold shadow-lg shadow-agro-green/20 hover:bg-agro-green/90 transition-all flex items-center gap-2">
          <UserPlus className="w-5 h-5" /> Add New User
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex gap-4">
            <button className="text-sm font-bold text-agro-green border-b-2 border-agro-green pb-1">All Users</button>
            <button className="text-sm font-medium text-slate-400 hover:text-slate-600 pb-1">Admins</button>
            <button className="text-sm font-medium text-slate-400 hover:text-slate-600 pb-1">Farmers</button>
            <button className="text-sm font-medium text-slate-400 hover:text-slate-600 pb-1">Vendors</button>
          </div>
          <div className="text-xs text-slate-400 font-medium">Total: {users.length} users</div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Joined Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((user, i) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={user.id} 
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-agro-light flex items-center justify-center text-agro-green font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{user.name}</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Shield className="w-3.5 h-3.5 text-agro-accent" />
                      <span className="text-xs font-bold text-slate-700 capitalize">{user.role}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {user.joined}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                      user.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setEditingUser(user)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <Edit3 className="w-4 h-4 text-slate-400 hover:text-agro-green" />
                      </button>
                      <button onClick={() => handleDelete(user.id)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-500" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setEditingUser(null)} />
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-md rounded-3xl shadow-2xl relative overflow-hidden">
            <form onSubmit={handleEdit} className="p-8 space-y-6">
              <h3 className="text-2xl font-bold text-slate-900">Edit User</h3>
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Name</label>
                  <input required type="text" value={editingUser.name} onChange={e => setEditingUser({...editingUser, name: e.target.value})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Email</label>
                  <input required type="email" value={editingUser.email} onChange={e => setEditingUser({...editingUser, email: e.target.value})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Role</label>
                  <select value={editingUser.role} onChange={e => setEditingUser({...editingUser, role: e.target.value as any})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl">
                    <option value="admin">Admin</option>
                    <option value="farmer">Farmer</option>
                    <option value="vendor">Vendor</option>
                    <option value="technician">Technician</option>
                    <option value="customer">Customer</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Status</label>
                  <select value={editingUser.status} onChange={e => setEditingUser({...editingUser, status: e.target.value as any})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setEditingUser(null)} className="flex-1 py-3 border border-slate-200 rounded-xl font-bold text-slate-600">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-agro-green text-white rounded-xl font-bold">Save Changes</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-4">Role Distribution</h4>
          <div className="space-y-3">
            {['Admin', 'Farmer', 'Technician', 'Vendor', 'Customer'].map(role => (
              <div key={role} className="flex items-center justify-between">
                <span className="text-xs text-slate-500">{role}</span>
                <div className="flex-1 mx-4 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-agro-green" style={{ width: `${Math.random() * 60 + 20}%` }} />
                </div>
                <span className="text-xs font-bold text-slate-700">{Math.floor(Math.random() * 10) + 1}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="md:col-span-2 bg-agro-green p-8 rounded-3xl text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">Security Audit Required</h3>
            <p className="text-white/70 text-sm mb-6 max-w-md">
              There are 3 inactive accounts that haven't logged in for over 90 days. 
              Review their permissions to maintain platform security.
            </p>
            <button className="px-6 py-2 bg-white text-agro-green rounded-xl font-bold text-sm">
              Start Audit
            </button>
          </div>
          <UsersIcon className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5" />
        </div>
      </div>
    </div>
  );
};
