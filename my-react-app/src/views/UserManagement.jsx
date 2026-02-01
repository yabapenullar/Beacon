import { useState } from 'react';
import { Search, Filter, MoreVertical, Eye, Lock, Ban } from 'lucide-react';

export default function UserManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);

  // Mock users data
  const users = [
    {
      id: 'USR-001',
      name: 'Maria Santos',
      avatar: '👩‍💼',
      role: 'Admin',
      status: 'active',
      joinDate: '2025-06-15',
    },
    {
      id: 'USR-002',
      name: 'Juan dela Cruz',
      avatar: '👨‍💼',
      role: 'Dispatcher',
      status: 'active',
      joinDate: '2025-08-20',
    },
    {
      id: 'USR-003',
      name: 'Angela Reyes',
      avatar: '👩‍💼',
      role: 'Operator',
      status: 'active',
      joinDate: '2025-09-10',
    },
    {
      id: 'USR-004',
      name: 'Robert Fernandez',
      avatar: '👨‍💼',
      role: 'Admin',
      status: 'active',
      joinDate: '2025-07-05',
    },
    {
      id: 'USR-005',
      name: 'Patricia Gonzales',
      avatar: '👩‍💼',
      role: 'Dispatcher',
      status: 'banned',
      joinDate: '2025-10-01',
    },
    {
      id: 'USR-006',
      name: 'Carlos Mendoza',
      avatar: '👨‍💼',
      role: 'Operator',
      status: 'active',
      joinDate: '2025-11-12',
    },
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         user.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'Admin':
        return 'bg-red-900/40 text-red-300';
      case 'Dispatcher':
        return 'bg-[#2596be]/40 text-[#2596be]';
      case 'Operator':
        return 'bg-green-900/40 text-green-300';
      default:
        return 'bg-[#1a2329] text-slate-300';
    }
  };

  const getStatusColor = (status) => {
    return status === 'active' 
      ? 'bg-green-900/40 text-green-300' 
      : 'bg-red-900/40 text-red-300';
  };

  return (
    <div className="flex flex-col h-full bg-[#151c1f]">
      {/* Header */}
      <div className="bg-[#1a2329] border-b border-[#2596be]/20 px-6 py-4">
        <h1 className="text-2xl font-bold text-white">USER MANAGEMENT</h1>
        <p className="text-sm text-slate-400 mt-1">Manage system users and permissions</p>
      </div>

      {/* Controls */}
      <div className="bg-[#1a2329]/50 border-b border-[#2596be]/20 px-6 py-4">
        <div className="flex gap-4 items-center max-w-5xl">
          {/* Search */}
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search by name or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-[#2596be]/30 rounded-lg bg-[#151c1f] text-white placeholder-slate-500 focus:outline-none focus:border-[#2596be] focus:ring-2 focus:ring-[#2596be]/20"
            />
          </div>

          {/* Role Filter */}
          <div className="relative">
            <div className="flex items-center gap-2 px-4 py-2 border border-[#2596be]/30 rounded-lg bg-[#151c1f]">
              <Filter size={18} className="text-[#2596be]" />
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="bg-[#151c1f] font-medium text-white focus:outline-none cursor-pointer appearance-none pr-8"
                style={{color: 'white'}}
              >
                <option value="all">All Roles</option>
                <option value="Admin">Admin</option>
                <option value="Dispatcher">Dispatcher</option>
                <option value="Operator">Operator</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="flex-1 overflow-x-auto">
        <div className="inline-block w-full">
          <table className="w-full bg-[#1a2329]/50">
            {/* Table head */}
            <thead>
              <tr className="border-b border-[#2596be]/20 bg-[#1a2329]">
                <th className="px-6 py-4 text-left text-xs font-bold text-[#2596be] uppercase">User</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-[#2596be] uppercase">Role</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-[#2596be] uppercase">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-[#2596be] uppercase">Joined</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-[#2596be] uppercase">Actions</th>
              </tr>
            </thead>

            {/* Table body */}
            <tbody>
              {filteredUsers.map((user, index) => (
                <tr 
                  key={user.id}
                  className={`border-b border-[#2596be]/10 transition-colors hover:bg-[#1a2329]/80 ${
                    index % 2 === 0 ? 'bg-[#151c1f]' : 'bg-[#1a2329]/40'
                  }`}
                >
                  {/* User column */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#2596be]/30 flex items-center justify-center text-lg">
                        {user.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{user.name}</p>
                        <p className="text-xs text-slate-500 font-mono">{user.id}</p>
                      </div>
                    </div>
                  </td>

                  {/* Role column */}
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded text-xs font-bold ${getRoleBadgeColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>

                  {/* Status column */}
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded text-xs font-bold ${getStatusColor(user.status)}`}>
                      {user.status === 'active' ? 'Active' : 'Banned'}
                    </span>
                  </td>

                  {/* Joined date column */}
                  <td className="px-6 py-4">
                    <p className="text-slate-300 font-mono text-sm">{user.joinDate}</p>
                  </td>

                  {/* Actions column */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        title="View Profile"
                        className="p-2 hover:bg-[#2596be]/20 rounded-lg transition-colors text-[#2596be]"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        title="Reset Password"
                        className="p-2 hover:bg-slate-500/20 rounded-lg transition-colors text-slate-400"
                      >
                        <Lock size={18} />
                      </button>
                      <button
                        title="Block Account"
                        className="p-2 hover:bg-red-900/20 rounded-lg transition-colors text-red-400"
                      >
                        <Ban size={18} />
                      </button>
                      <button
                        title="More options"
                        className="p-2 hover:bg-slate-500/20 rounded-lg transition-colors text-slate-400"
                      >
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Empty state */}
          {filteredUsers.length === 0 && (
            <div className="w-full p-12 text-center bg-[#1a2329]/50 border-t border-[#2596be]/20">
              <p className="text-slate-300 font-medium">No users found</p>
              <p className="text-slate-500 text-sm mt-1">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer info */}
      <div className="bg-[#1a2329]/50 border-t border-[#2596be]/20 px-6 py-3">
        <p className="text-xs text-slate-400">
          Showing <span className="font-semibold">{filteredUsers.length}</span> of <span className="font-semibold">{users.length}</span> users
        </p>
      </div>
    </div>
  );
}
