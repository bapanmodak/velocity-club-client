import { useQuery } from '@tanstack/react-query';
import React, { useState, useMemo } from 'react';
import { Search, Users, Trash2, UserCheck, UserX, Shield, Crown, User } from 'lucide-react';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import { LoadingSpinner } from '../../../../components/Shared/LoadingSpinner';

const ManageUsersPage = () => {
    const axiosSecure = useAxiosSecure();
    const [searchTerm, setSearchTerm] = useState('');

    const { data: members = [], isLoading, isError, error } = useQuery({
        queryKey: ["all-members"],
        queryFn: async () => {
            const res = await axiosSecure.get("/users");
            return res.data;
        }
    });

    const filteredUsers = useMemo(() => {
        return members.filter(user => {
            const matchesSearch =
                user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.phone?.includes(searchTerm);
            return matchesSearch;
        });
    }, [members, searchTerm]);

    const handleDeleteUser = async (userId) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await axiosSecure.delete(`/users/${userId}`);
                // Refetch data or update state
            } catch (error) {
                console.error('Error deleting user:', error);
            }
        }
    };

    const getRoleIcon = (role) => {
        switch (role?.toLowerCase()) {
            case 'admin':
                return <Crown className="w-3 h-3" />;
            case 'moderator':
                return <Shield className="w-3 h-3" />;
            default:
                return <User className="w-3 h-3" />;
        }
    };

    const getRoleColor = (role) => {
        switch (role?.toLowerCase()) {
            case 'admin':
                return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'moderator':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'active':
                return 'bg-green-100 text-green-800';
            case 'inactive':
                return 'bg-red-100 text-red-800';
            case 'suspended':
                return 'bg-yellow-100 text-yellow-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    if (isLoading) return <LoadingSpinner />;
    if (isError) return <p className="text-red-500 mt-10 text-center">Error: {error.message}</p>;

    return (
        <div className="p-6 bg-gradient-to-br from-slate-50 to-gray-100 min-h-screen">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 bg-blue-600 rounded-xl shadow-lg">
                        <Users className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900">Manage Users</h1>
                        <p className="text-gray-600 mt-1">Manage all registered users and their permissions</p>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total Users</p>
                                <p className="text-2xl font-bold text-gray-900">{members.length}</p>
                            </div>
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <Users className="w-5 h-5 text-blue-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Active Users</p>
                                <p className="text-2xl font-bold text-green-600">
                                    {members.filter(u => u.status === 'active').length}
                                </p>
                            </div>
                            <div className="p-2 bg-green-100 rounded-lg">
                                <UserCheck className="w-5 h-5 text-green-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Inactive Users</p>
                                <p className="text-2xl font-bold text-red-600">
                                    {members.filter(u => u.status === 'inactive').length}
                                </p>
                            </div>
                            <div className="p-2 bg-red-100 rounded-lg">
                                <UserX className="w-5 h-5 text-red-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Admins</p>
                                <p className="text-2xl font-bold text-purple-600">
                                    {members.filter(u => u.role === 'admin').length}
                                </p>
                            </div>
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <Crown className="w-5 h-5 text-purple-600" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search and Filter Section */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search Bar */}
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by name, email, or phone..."
                            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Results Count */}
                <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                        Showing <span className="font-semibold text-gray-900">{filteredUsers.length}</span> of <span className="font-semibold text-gray-900">{members.length}</span> users
                    </div>
                    <div className="text-sm text-gray-500">
                        {filteredUsers.length !== members.length && `Filtered by: "${searchTerm}"`}
                    </div>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                            <tr>
                                <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">User</th>
                                <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">Contact</th>
                                <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">Role</th>
                                <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">Status</th>
                                <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">Joined</th>
                                <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredUsers.map((user) => (
                                <tr key={user._id || user.id} className="hover:bg-gray-50/50 transition-colors duration-150">
                                    {/* User Info */}
                                    <td className="py-5 px-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                                                <span className="text-white font-bold text-lg">
                                                    {user.name?.charAt(0)?.toUpperCase() || 'U'}
                                                </span>
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900 text-lg">{user.name || 'N/A'}</div>
                                                <div className="text-sm text-gray-500">ID: {user._id || user.id}</div>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Contact Info */}
                                    <td className="py-5 px-6">
                                        <div className="space-y-1">
                                            <div className="text-sm font-medium text-gray-900">{user.email || 'N/A'}</div>
                                            <div className="text-sm text-gray-500">{user.phone || 'N/A'}</div>
                                        </div>
                                    </td>

                                    {/* Role */}
                                    <td className="py-5 px-6">
                                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getRoleColor(user.role || 'user')}`}>
                                            {getRoleIcon(user.role || 'user')}
                                            {user.role || 'User'}
                                        </span>
                                    </td>

                                    {/* Status */}
                                    <td className="py-5 px-6">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status || 'active')}`}>
                                            <div className="w-2 h-2 rounded-full bg-current mr-1"></div>
                                            {user.status || 'Active'}
                                        </span>
                                    </td>

                                    {/* Joined Date */}
                                    <td className="py-5 px-6 text-sm font-medium text-gray-900">
                                        {user.created_at ? new Date(user.created_at).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric'
                                        }) : 'N/A'}
                                    </td>

                                    {/* Actions */}
                                    <td className="py-5 px-6">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => handleDeleteUser(user._id || user.id)}
                                                className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 border border-red-200 transition-all duration-200 hover:shadow-md"
                                                title="Delete User"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Empty State */}
                {filteredUsers.length === 0 && (
                    <div className="text-center py-12">
                        <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
                        <p className="text-gray-500">
                            {searchTerm ? `No users match "${searchTerm}"` : 'No users available'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageUsersPage;