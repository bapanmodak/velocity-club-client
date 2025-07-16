import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import { motion } from 'framer-motion';
import { FiSearch, FiTrash2, FiUser, FiMail, FiCalendar } from 'react-icons/fi';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import { LoadingSpinner } from '../../../../components/Shared/LoadingSpinner';

const ManageMembers = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = useState('');

    const { data: users = [], isLoading, error } = useQuery({
        queryKey: ['users'], // Notun query key
        queryFn: async () => {
            const res = await axiosSecure.get("/users");
            return res.data;
        }
    });

    const deleteMutation = useMutation({
        mutationFn: async (userId) => {
            return axiosSecure.delete(`/users/${userId}`);
        },
        onSuccess: () => {
            Swal.fire('Deleted!', 'The user has been removed.', 'success');
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
        onError: (err) => {
            Swal.fire('Error!', err.message || 'Failed to remove user.', 'error');
        }
    });

    const handleDelete = (userId) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "This will permanently delete the user!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                deleteMutation.mutate(userId);
            }
        });
    };

    const filteredMembers = useMemo(() => {
        const lowercasedSearchTerm = searchTerm.toLowerCase();

        return users
            .filter(user => user.role === 'member')
            .filter(member => {
                const nameMatch = member.name && member.name.toLowerCase().includes(lowercasedSearchTerm);
                const emailMatch = member.email && member.email.toLowerCase().includes(lowercasedSearchTerm);

                return nameMatch || emailMatch;
            });
    }, [users, searchTerm]);

    if (isLoading) return <LoadingSpinner />;
    if (error) return <p className="text-red-500 mt-10 text-center">Error: {error.message}</p>;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="p-6 min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800"
        >
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
                <div className="text-center md:text-left">
                    <h1 className="text-4xl font-bold font-display text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                        Manage Members
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">
                        Total Members: <span className="font-semibold text-blue-600 dark:text-blue-400">{filteredMembers.length}</span>
                    </p>
                </div>

                <div className="relative w-full md:w-auto">
                    <FiSearch className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400 text-lg" />
                    <input
                        type="text"
                        placeholder="Search members..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full md:w-80 pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all duration-200 shadow-sm"
                    />
                </div>
            </div>

            {/* Members Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredMembers.map((member, index) => (
                    <motion.div
                        key={member._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700 overflow-hidden"
                    >
                        {/* Card Header */}
                        <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 text-white">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="w-12 h-12 rounded-full border-3 border-white overflow-hidden shadow-md">
                                        <img
                                            src={member.photoURL}
                                            alt={member.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg truncate">{member.name}</h3>
                                        <p className="text-blue-100 text-sm">Member</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-4 space-y-3">
                            <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                                <FiMail className="text-blue-500 flex-shrink-0" />
                                <span className="text-sm truncate">{member.email}</span>
                            </div>

                            <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                                <FiCalendar className="text-green-500 flex-shrink-0" />
                                <span className="text-sm">
                                    Joined: {new Date(member.created_at).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric'
                                    })}
                                </span>
                            </div>
                        </div>

                        {/* Card Footer */}
                        <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                            <button
                                onClick={() => handleDelete(member._id)}
                                className="w-full py-2 px-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
                            >
                                <FiTrash2 className="text-lg" />
                                <span>Remove Member</span>
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Empty State */}
            {filteredMembers.length === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16"
                >
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-12 max-w-md mx-auto">
                        <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <FiUser className="text-white text-3xl" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                            No Members Found
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                            {searchTerm ? 'No members match your search criteria.' : 'No members have joined yet.'}
                        </p>
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
};

export default ManageMembers;