import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import { motion } from 'framer-motion';
import { FiSearch, FiTrash2 } from 'react-icons/fi';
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
            className="p-4"
        >
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <h1 className="text-3xl font-bold font-display text-text">
                    Manage Members ({filteredMembers.length})
                </h1>
                <div className="relative w-full md:w-auto">
                    <FiSearch className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input input-bordered w-full md:w-64 pl-10"
                    />
                </div>
            </div>

            {/* Members Table */}
            <div className="overflow-x-auto bg-background rounded-lg shadow-md">
                <table className="table w-full">
                    <thead className="bg-gray-100 dark:bg-gray-800 text-text ">
                        <tr className=''>
                            <th className="p-4 text-left lg:pl-20">Member Info</th>
                            <th className="p-4 text-left">Membership Date</th>
                            <th className="p-4 text-left">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMembers.map((member) => (
                            <motion.tr
                                key={member._id}
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-200 dark:border-gray-700"
                            >
                                <td className="p-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle w-12 h-12">
                                                <img src={member.photoURL} alt={member.name} />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-bold">{member.name}</div>
                                            <div className="text-sm opacity-70">{member.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4">{new Date(member.created_at).toLocaleDateString()}</td>
                                <td className="p-4">
                                    <button
                                        onClick={() => handleDelete(member._id)}
                                        className="btn btn-sm btn-ghost text-red-500 hover:bg-red-500 hover:text-white flex gap-2 items-center"
                                    >
                                        <FiTrash2 /> Remove
                                    </button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
                {filteredMembers.length === 0 && (
                    <p className="text-center text-gray-500 p-8">No members found.</p>
                )}
            </div>
        </motion.div>
    );
};

export default ManageMembers;