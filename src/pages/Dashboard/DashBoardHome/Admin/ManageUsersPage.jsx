import { useQuery } from '@tanstack/react-query';
import React, { useState, useMemo } from 'react';
import { Search, Users, Trash2 } from 'lucide-react';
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

    console.log(members);
    const filteredUsers = useMemo(() => {
        return members.filter(user => {
            const matchesSearch =
                user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.phone?.includes(searchTerm);

            return matchesSearch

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

    if (isLoading) return <LoadingSpinner />;
    if (isError) return <p className="text-red-500 mt-10 text-center">Error: {error.message}</p>;

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                    <Users className="w-8 h-8" />
                    Manage Users
                </h1>
                <p className="text-gray-600">Manage all registered users and their permissions</p>
            </div>

            {/* Search and Filter Section */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search Bar */}
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search by name, email, or phone..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>


                </div>

                {/* Results Count */}
                <div className="mt-4 text-sm text-gray-600">
                    Showing {filteredUsers.length} of {members.length} users
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="text-left py-3 px-6 font-medium text-gray-700">User</th>
                                <th className="text-left py-3 px-6 font-medium text-gray-700">Contact</th>
                                <th className="text-left py-3 px-6 font-medium text-gray-700">Role</th>

                                <th className="text-left py-3 px-6 font-medium text-gray-700">Joined</th>
                                <th className="text-left py-3 px-6 font-medium text-gray-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredUsers.map((user) => (
                                <tr key={user._id || user.id} className="hover:bg-gray-50">
                                    {/* User Info */}
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                                <span className="text-blue-600 font-medium text-sm">
                                                    {user.name?.charAt(0)?.toUpperCase() || 'U'}
                                                </span>
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-900">{user.name || 'N/A'}</div>
                                                <div className="text-sm text-gray-500">ID: {user._id || user.id}</div>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Contact Info */}
                                    <td className="py-4 px-6">
                                        <div className="text-sm text-gray-900">{user.email || 'N/A'}</div>
                                        <div className="text-sm text-gray-500">{user.phone || 'N/A'}</div>
                                    </td>

                                    {/* Role */}
                                    <td className="py-4 px-6">
                                        <p className="bg-gray-100 inline-block rounded-2xl px-2 py-1 text-xs">User</p>
                                    </td>



                                    {/* Joined Date */}
                                    <td className="py-4 px-6 text-sm text-gray-900">
                                        {user.created_at ? new Date(user.created_at).toLocaleDateString()
                                            : 'N/A'
                                        }
                                    </td>

                                    {/* Actions */}
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-2">

                                            <button
                                                onClick={() => handleDeleteUser(user._id || user.id)}
                                                className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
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


            </div>
        </div>
    );
};

export default ManageUsersPage;