import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import Modal from 'react-modal';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit, FiTrash2, FiClock, FiDollarSign, FiImage } from 'react-icons/fi';
import useAxiosSecure from '../../../../../hooks/useAxiosSecure';
import Button from '../../../../../components/Shared/Button';
import { LoadingSpinner } from '../../../../../components/Shared/LoadingSpinner';

// Enhanced Modal custom style with backdrop blur
const customModalStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50%',
        transform: 'translate(-50%, -50%)',
        border: 'none',
        background: 'transparent',
        padding: 0,
        maxHeight: '90vh',
        overflow: 'auto',
    },
    overlay: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        zIndex: 1000,
    },
};

const ManageCourtsPage = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();

    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedCourt, setSelectedCourt] = useState(null);

    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    // Fetch courts
    const { data: courts = [], isLoading } = useQuery({
        queryKey: ['all-courts'],
        queryFn: async () => {
            const res = await axiosSecure.get('/courts');
            return res.data;
        }
    });

    // Add court
    const addMutation = useMutation({
        mutationFn: async (newCourt) => axiosSecure.post('/courts', newCourt),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['all-courts'] });
            Swal.fire({
                title: 'Success!',
                text: 'New court has been added successfully.',
                icon: 'success',
                confirmButtonColor: '#10b981'
            });
            closeModal();
        }
    });

    // Update court
    const updateMutation = useMutation({
        mutationFn: async (updatedCourt) => axiosSecure.patch(`/courts/${selectedCourt._id}`, updatedCourt),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['all-courts'] });
            Swal.fire({
                title: 'Updated!',
                text: 'Court data has been updated successfully.',
                icon: 'success',
                confirmButtonColor: '#10b981'
            });
            closeModal();
        }
    });

    // Delete court
    const deleteMutation = useMutation({
        mutationFn: async (courtId) => axiosSecure.delete(`/courts/${courtId}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['all-courts'] });
            Swal.fire({
                title: 'Deleted!',
                text: 'The court has been deleted successfully.',
                icon: 'success',
                confirmButtonColor: '#10b981'
            });
        }
    });

    const openModal = (court = null) => {
        setSelectedCourt(court);
        if (court) {
            reset(court);
        } else {
            reset({
                name: '',
                type: '',
                image: '',
                pricePerSession: '',
                availableSlots: [],
            });
        }
        setModalIsOpen(true);
    };

    const closeModal = () => setModalIsOpen(false);

    const onSubmit = (data) => {
        const formattedData = {
            ...data,
            pricePerSession: parseFloat(data.pricePerSession),
        };

        if (selectedCourt) {
            updateMutation.mutate(formattedData);
        } else {
            addMutation.mutate(formattedData);
        }
    };

    const handleDelete = (courtId) => {
        Swal.fire({
            title: 'Are you sure?',
            text: 'This action cannot be undone!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel',
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280',
            background: '#ffffff',
            customClass: {
                popup: 'rounded-2xl shadow-2xl',
                confirmButton: 'rounded-lg px-6 py-3 font-semibold',
                cancelButton: 'rounded-lg px-6 py-3 font-semibold'
            }
        }).then((result) => {
            if (result.isConfirmed) {
                deleteMutation.mutate(courtId);
            }
        });
    };

    if (isLoading) return <LoadingSpinner />;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
            {/* Enhanced Header with gradient background */}
            <div className="relative mb-12">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl opacity-10"></div>
                <div className="relative flex justify-between items-center bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700">
                    <div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                            Manage Courts
                        </h1>
                        <p className="text-gray-600 dark:text-gray-300 text-lg">
                            Add, edit, and manage your sports courts
                        </p>
                    </div>
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Button
                            onClick={() => openModal()}
                            className="flex items-center gap-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                            <FiPlus size={24} /> Add New Court
                        </Button>
                    </motion.div>
                </div>
            </div>

            {/* Enhanced Court Cards Grid */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                initial="hidden"
                animate="visible"
                variants={{
                    visible: {
                        transition: {
                            staggerChildren: 0.1,
                            delayChildren: 0.2
                        }
                    }
                }}
            >
                {courts.map((court) => (
                    <motion.div
                        key={court._id}
                        variants={{
                            hidden: { opacity: 0, y: 30, scale: 0.9 },
                            visible: { opacity: 1, y: 0, scale: 1 }
                        }}
                        whileHover={{ y: -8, scale: 1.02 }}
                        className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden group border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-500"
                    >
                        <div className="relative overflow-hidden">
                            <img
                                src={court.image}
                                alt={court.name}
                                className="h-56 w-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="flex gap-2">
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => openModal(court)}
                                        className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition-colors duration-200"
                                    >
                                        <FiEdit size={18} />
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => handleDelete(court._id)}
                                        className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-lg transition-colors duration-200"
                                    >
                                        <FiTrash2 size={18} />
                                    </motion.button>
                                </div>
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-xl font-bold text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                                    {court.name}
                                </h3>
                                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium">
                                    {court.type}
                                </span>
                            </div>

                            <div className="flex items-center gap-2 mb-4">
                                <FiDollarSign className="text-green-500" size={18} />
                                <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                                    ₹{court.pricePerSession}
                                </span>
                                <span className="text-gray-500 dark:text-gray-400 text-sm">per session</span>
                            </div>

                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                <FiClock size={16} />
                                <span className="text-sm">
                                    {court.availableSlots?.length || 0} slots available
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Enhanced Modal */}
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                style={customModalStyles}
                contentLabel="Court Form Modal"
                ariaHideApp={false}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 50 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                >
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="bg-white dark:bg-gray-900 p-10 rounded-3xl shadow-2xl w-full max-w-2xl mx-auto border border-gray-200 dark:border-gray-700"
                    >
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                                {selectedCourt ? 'Edit Court' : 'Add New Court'}
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                {selectedCourt ? 'Update court information' : 'Create a new court for booking'}
                            </p>
                        </div>

                        <div className="space-y-6">
                            {/* Court Name */}
                            <div className="group">
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Court Name
                                </label>
                                <input
                                    {...register("name", { required: "Court name is required" })}
                                    placeholder="Enter court name"
                                    className="w-full px-5 py-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                />
                                {errors.name && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-red-500 text-sm mt-2 flex items-center gap-1"
                                    >
                                        {errors.name.message}
                                    </motion.p>
                                )}
                            </div>

                            {/* Court Type */}
                            <div className="group">
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Court Type
                                </label>
                                <input
                                    {...register("type", { required: "Court type is required" })}
                                    placeholder="e.g., Tennis, Basketball, Badminton"
                                    className="w-full px-5 py-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                />
                                {errors.type && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-red-500 text-sm mt-2"
                                    >
                                        {errors.type.message}
                                    </motion.p>
                                )}
                            </div>

                            {/* Image URL */}
                            <div className="group">
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                                    <FiImage /> Image URL
                                </label>
                                <input
                                    {...register("image", { required: "Image URL is required" })}
                                    placeholder="https://example.com/court-image.jpg"
                                    className="w-full px-5 py-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                />
                                {errors.image && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-red-500 text-sm mt-2"
                                    >
                                        {errors.image.message}
                                    </motion.p>
                                )}
                            </div>

                            {/* Price Per Session */}
                            <div className="group">
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                                    <FiDollarSign /> Price Per Session (₹)
                                </label>
                                <input
                                    {...register("pricePerSession", { required: "Price is required" })}
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    placeholder="500"
                                    className="w-full px-5 py-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                />
                                {errors.pricePerSession && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-red-500 text-sm mt-2"
                                    >
                                        {errors.pricePerSession.message}
                                    </motion.p>
                                )}
                            </div>

                            {/* Available Slots */}
                            <div className="group">
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                                    <FiClock /> Available Time Slots
                                </label>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                                    Hold Ctrl/Cmd to select multiple slots
                                </p>
                                <select
                                    multiple
                                    {...register("availableSlots", { required: "Please select at least one slot" })}
                                    className="w-full h-48 px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-200"
                                >
                                    <option value="06:00 AM - 07:00 AM">06:00 AM - 07:00 AM</option>
                                    <option value="07:00 AM - 08:00 AM">07:00 AM - 08:00 AM</option>
                                    <option value="08:00 AM - 09:00 AM">08:00 AM - 09:00 AM</option>
                                    <option value="09:00 AM - 10:00 AM">09:00 AM - 10:00 AM</option>
                                    <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
                                    <option value="05:00 PM - 06:00 PM">05:00 PM - 06:00 PM</option>
                                    <option value="06:00 PM - 07:00 PM">06:00 PM - 07:00 PM</option>
                                    <option value="07:00 PM - 08:00 PM">07:00 PM - 08:00 PM</option>
                                    <option value="08:00 PM - 09:00 PM">08:00 PM - 09:00 PM</option>
                                    <option value="09:00 PM - 10:00 PM">09:00 PM - 10:00 PM</option>
                                </select>
                                {errors.availableSlots && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-red-500 text-sm mt-2"
                                    >
                                        {errors.availableSlots.message}
                                    </motion.p>
                                )}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-end items-center gap-4 mt-10">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                type="button"
                                onClick={closeModal}
                                className="px-8 py-4 rounded-xl border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 font-semibold"
                            >
                                Cancel
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                type="submit"
                                className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                            >
                                {selectedCourt ? 'Update Court' : 'Create Court'}
                            </motion.button>
                        </div>
                    </form>
                </motion.div>
            </Modal>
        </div>
    );
};

export default ManageCourtsPage;