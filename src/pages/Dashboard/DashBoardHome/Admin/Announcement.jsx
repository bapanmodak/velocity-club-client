import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import { motion } from 'framer-motion';
import Button from '../../../../components/Shared/Button';
import { FiTrash2, FiSend } from 'react-icons/fi';
import useAuth from '../../../../hooks/useAuth';
import useRole from '../../../../hooks/useRole';

const Announcement = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const { user } = useAuth();
    const { role, isRoleLoading } = useRole();

    const [formData, setFormData] = useState({ title: '', message: '' });

    // Fetch all announcements
    const { data: announcements = [], isLoading } = useQuery({
        queryKey: ['announcements'],
        queryFn: async () => {
            const res = await axiosSecure.get('/announcements');
            return res.data;
        }
    });
    console.log(announcements);

    // Mutation for posting a new announcement
    const postMutation = useMutation({
        mutationFn: async (newAnnouncement) => {
            return axiosSecure.post('/announcements', newAnnouncement);
        },
        onSuccess: () => {
            Swal.fire('Posted!', 'Your announcement has been published.', 'success');
            queryClient.invalidateQueries({ queryKey: ['announcements'] });
            setFormData({ title: '', message: '' });
        },
        onError: (err) => {
            Swal.fire('Error!', err.response?.data?.message || 'Failed to post.', 'error');
        }
    });

    // Mutation for deleting an announcement
    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            return axiosSecure.delete(`/announcements/${id}`);
        },
        onSuccess: () => {
            Swal.fire('Deleted!', 'The announcement has been deleted.', 'success');
            queryClient.invalidateQueries({ queryKey: ['announcements'] });
        }
    });

    const handlePost = (e) => {
        e.preventDefault();
        if (formData.title && formData.message) {
            const newAnnouncement = {
                ...formData,
                author: user?.displayName,
                email: user?.email,
            };
            postMutation.mutate(newAnnouncement);
        }
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                deleteMutation.mutate(id);
            }
        });
    };

    if (isRoleLoading || isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    <div className="mt-4 text-center text-gray-600 font-medium">Loading announcements...</div>
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto px-6 py-8 min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800"
        >
            {/* Header */}
            <div className="text-center mb-12">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4"
                >
                    📢 Announcements
                </motion.h2>
                <p className="text-gray-600 dark:text-gray-300 text-lg">Stay updated with the latest news and updates</p>
            </div>

            {/* Admin Post Form */}
            {role === 'admin' && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4">
                            <h3 className="text-white font-bold text-lg">Create New Announcement</h3>
                        </div>
                        <form onSubmit={handlePost} className="p-6 space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Title
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    placeholder="Enter announcement title..."
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    placeholder="What would you like to announce?"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 resize-none h-32"
                                    required
                                />
                            </div>
                            <Button
                                type="submit"
                                disabled={postMutation.isLoading}
                                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                            >
                                <FiSend className="text-lg" />
                                {postMutation.isLoading ? 'Publishing...' : 'Publish Announcement'}
                            </Button>
                        </form>
                    </div>
                </motion.div>
            )}

            {/* Display Announcements */}
            <div className="space-y-6">
                {announcements.length > 0 ? (
                    <>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">Recent Announcements</h3>
                        {announcements.map((item, index) => (
                            <motion.div
                                key={item._id}
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 relative group overflow-hidden"
                            >
                                {/* Gradient border accent */}
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600"></div>

                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex-1">
                                            <h4 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                                                {item.title}
                                            </h4>
                                            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                                                <span className="flex items-center gap-1">
                                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                                    By {item.author}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                                    {new Date(item.createdAt).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </span>
                                            </div>
                                        </div>

                                        {role === 'admin' && (
                                            <button
                                                onClick={() => handleDelete(item._id)}
                                                className="p-2 rounded-full bg-red-50 dark:bg-red-900/20 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/40 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
                                                title="Delete Announcement"
                                            >
                                                <FiTrash2 className="text-lg" />
                                            </button>
                                        )}
                                    </div>

                                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 mt-4">
                                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                            {item.message}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-16"
                    >
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-12">
                            <div className="text-6xl mb-6">📭</div>
                            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                                No Announcements Yet
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-lg">
                                Stay tuned for important updates and announcements!
                            </p>
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

export default Announcement;