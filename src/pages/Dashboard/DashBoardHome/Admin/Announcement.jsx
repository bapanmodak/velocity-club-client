import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../../hooks/useAxiosSecure'; // <-- Sothik hook naam
import { motion } from 'framer-motion';
import Button from '../../../../components/Shared/Button';
import { FiTrash2, FiSend } from 'react-icons/fi';
import useAuth from '../../../../hooks/useAuth';
import useRole from '../../../../hooks/useRole';

const Announcement = () => {
    const axiosSecure = useAxiosSecure(); // <-- Sothik hook call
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

    if (isRoleLoading || isLoading) return <div className="text-center mt-10"><span className="loading loading-spinner loading-lg"></span></div>;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto px-4 py-6"
        >
            <h2 className="text-3xl font-bold font-display mb-8 text-text">📢 Announcements</h2>

            {/* Admin Post Form */}
            {role === 'admin' && (
                <motion.form
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handlePost}
                    className="space-y-4 mb-10 bg-background dark:bg-gray-800 p-6 rounded-lg shadow-md"
                >
                    <input
                        type="text"
                        name="title"
                        placeholder="Announcement Title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="input input-bordered w-full"
                        required
                    />
                    <textarea
                        name="message"
                        placeholder="What's on your mind?"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="textarea textarea-bordered w-full h-28"
                        required
                    />
                    <Button type="submit" disabled={postMutation.isLoading} className="flex items-center gap-2">
                        <FiSend />
                        {postMutation.isLoading ? 'Posting...' : 'Post Announcement'}
                    </Button>
                </motion.form>
            )}

            {/* Display Announcements */}
            <div className="space-y-4">
                {announcements.length > 0 ? announcements.map((item) => (
                    <motion.div
                        key={item._id}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="bg-white dark:bg-gray-700 p-5 rounded-lg shadow border-l-4 border-primary relative group"
                    >
                        <h3 className="text-lg font-semibold text-text">{item.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                            Posted by {item.author} on {new Date(item.createdAt).toLocaleDateString()}
                        </p>
                        <p className="text-gray-700 dark:text-gray-200">{item.message}</p>

                        {role === 'admin' && (
                            <button
                                onClick={() => handleDelete(item._id)}
                                className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-gray-600 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Delete Announcement"
                            >
                                <FiTrash2 />
                            </button>
                        )}
                    </motion.div>
                )) : (
                    <p className="text-center text-gray-500 py-12">No announcements have been posted yet.</p>
                )}
            </div>
        </motion.div>
    );
};

export default Announcement;
