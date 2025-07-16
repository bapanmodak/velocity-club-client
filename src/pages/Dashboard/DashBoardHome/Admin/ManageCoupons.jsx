import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import Modal from 'react-modal';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit, FiTrash2, FiTag, FiPercent, FiGift } from 'react-icons/fi';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import Button from '../../../../components/Shared/Button';
import { LoadingSpinner } from '../../../../components/Shared/LoadingSpinner';

// Modal custom style for centering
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
    },
    overlay: {
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(5px)',
    },
};

const ManageCoupons = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();

    // State for modal and form
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedCoupon, setSelectedCoupon] = useState(null);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    // Fetch all coupons
    const { data: coupons = [], isLoading } = useQuery({
        queryKey: ['all-coupons'],
        queryFn: async () => {
            const res = await axiosSecure.get('/coupons');
            return res.data;
        }
    });

    // Mutation: Add a new coupon
    const addMutation = useMutation({
        mutationFn: async (newCoupon) => axiosSecure.post('/coupons', newCoupon),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['all-coupons'] });
            Swal.fire('Success!', 'New coupon has been added.', 'success');
            closeModal();
        }
    });

    // Mutation: Update a coupon
    const updateMutation = useMutation({
        mutationFn: async (updatedCoupon) => axiosSecure.patch(`/coupons/${selectedCoupon._id}`, updatedCoupon),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['all-coupons'] });
            Swal.fire('Updated!', 'Coupon has been updated.', 'success');
            closeModal();
        }
    });

    // Mutation: Delete a coupon
    const deleteMutation = useMutation({
        mutationFn: async (couponId) => axiosSecure.delete(`/coupons/${couponId}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['all-coupons'] });
            Swal.fire('Deleted!', 'The coupon has been deleted.', 'success');
        }
    });

    // Modal and form handling functions
    const openModal = (coupon = null) => {
        setSelectedCoupon(coupon);
        if (coupon) {
            reset(coupon);
        } else {
            reset({ code: '', title: '', discount: '', theme: 'primary' });
        }
        setModalIsOpen(true);
    };
    const closeModal = () => setModalIsOpen(false);

    const onSubmit = (data) => {
        if (selectedCoupon) {
            updateMutation.mutate(data);
        } else {
            addMutation.mutate(data);
        }
    };

    const handleDelete = (couponId) => {
        Swal.fire({
            title: 'Are you sure?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                deleteMutation.mutate(couponId);
            }
        });
    };

    const getThemeColors = (theme) => {
        switch (theme) {
            case 'primary':
                return 'bg-gradient-to-r from-blue-500 to-purple-600';
            case 'accent':
                return 'bg-gradient-to-r from-green-500 to-teal-600';
            default:
                return 'bg-gradient-to-r from-gray-500 to-gray-600';
        }
    };

    if (isLoading) return <LoadingSpinner />;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-7xl mx-auto"
            >
                {/* Page Header */}
                <div className="mb-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                    >
                        <div>
                            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                                🎟️ Manage Coupons
                            </h1>
                            <p className="text-gray-600 dark:text-gray-300 text-lg">
                                Create and manage discount coupons for your customers
                            </p>
                        </div>
                        <Button
                            onClick={() => openModal()}
                            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
                        >
                            <FiPlus size={22} className="text-lg inline-block" /> Add New Coupon
                        </Button>
                    </motion.div>
                </div>

                {/* Coupons Grid */}
                {coupons.length > 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {coupons.map((coupon, index) => (
                            <motion.div
                                key={coupon._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                            >
                                {/* Coupon Header */}
                                <div className={`${getThemeColors(coupon.theme)} p-4 text-white relative overflow-hidden`}>
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10"></div>
                                    <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full translate-y-8 -translate-x-8"></div>
                                    <div className="relative z-10 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <FiTag className="text-xl" />
                                            <span className="font-bold text-lg">{coupon.code}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <FiPercent className="text-sm" />
                                        </div>
                                    </div>
                                </div>

                                {/* Coupon Content */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                                        {coupon.title}
                                    </h3>
                                    <div className="flex items-center gap-2 mb-4">
                                        <FiGift className="text-green-500" />
                                        <span className="text-2xl font-bold text-green-600">
                                            {coupon.discount}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="text-sm text-gray-500 dark:text-gray-400">Theme:</span>
                                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300 capitalize">
                                            {coupon.theme}
                                        </span>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="px-6 pb-6 flex gap-2">
                                    <button
                                        onClick={() => openModal(coupon)}
                                        className="flex-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 font-medium"
                                    >
                                        <FiEdit className="text-sm" />
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(coupon._id)}
                                        className="flex-1 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 font-medium"
                                    >
                                        <FiTrash2 className="text-sm" />
                                        Delete
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-16"
                    >
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-12 max-w-md mx-auto">
                            <div className="text-6xl mb-6">🎟️</div>
                            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                                No Coupons Yet
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
                                Create your first coupon to offer discounts to your customers
                            </p>
                            <Button
                                onClick={() => openModal()}
                                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2 mx-auto"
                            >
                                <FiPlus className="text-lg" /> Create First Coupon
                            </Button>
                        </div>
                    </motion.div>
                )}

                {/* Add/Edit Modal */}
                <Modal isOpen={modalIsOpen} onRequestClose={closeModal} style={customModalStyles} contentLabel="Coupon Form Modal">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md mx-auto overflow-hidden"
                    >
                        {/* Modal Header */}
                        <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                <FiTag />
                                {selectedCoupon ? 'Edit Coupon' : 'Create New Coupon'}
                            </h2>
                        </div>

                        {/* Modal Form */}
                        <form onSubmit={handleSubmit(onSubmit)} className="p-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Coupon Code
                                    </label>
                                    <input
                                        {...register("code", { required: "Coupon code is required" })}
                                        placeholder="e.g., VELOCITY15"
                                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 font-mono"
                                    />
                                    {errors.code && <p className="text-red-500 text-sm mt-1">{errors.code.message}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Title
                                    </label>
                                    <input
                                        {...register("title", { required: "Title is required" })}
                                        placeholder="e.g., Weekend Bonanza"
                                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                                    />
                                    {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Discount
                                    </label>
                                    <input
                                        {...register("discount", { required: "Discount is required" })}
                                        placeholder="e.g., 15% OFF"
                                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                                    />
                                    {errors.discount && <p className="text-red-500 text-sm mt-1">{errors.discount.message}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Theme
                                    </label>
                                    <select
                                        {...register("theme")}
                                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                                    >
                                        <option value="primary">Primary Theme (Blue-Purple)</option>
                                        <option value="accent">Accent Theme (Green-Teal)</option>
                                        <option value="default">Default Theme (Gray)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex gap-3 mt-8">
                                <Button
                                    type="button"
                                    onClick={closeModal}
                                    className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 py-3 px-4 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-3 px-4 rounded-lg transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
                                >
                                    {selectedCoupon ? 'Update' : 'Create'}
                                </Button>
                            </div>
                        </form>
                    </motion.div>
                </Modal>
            </motion.div>
        </div>
    );
};

export default ManageCoupons;
