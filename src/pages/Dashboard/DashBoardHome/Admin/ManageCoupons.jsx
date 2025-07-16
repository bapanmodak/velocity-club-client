import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import Modal from 'react-modal';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit, FiTrash2, FiTag } from 'react-icons/fi';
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
    },
    overlay: {
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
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

    if (isLoading) return <LoadingSpinner />;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Page Header */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold font-display text-text">Manage Coupons</h1>
                <Button onClick={() => openModal()} className="flex items-center gap-2">
                    <FiPlus /> Add New Coupon
                </Button>
            </div>

            {/* Coupons Table */}
            <div className="overflow-x-auto bg-background rounded-lg shadow-md">
                <table className="table w-full">
                    <thead className="bg-gray-100 dark:bg-gray-800 text-text">
                        <tr>
                            <th className="p-4">Coupon Code</th>
                            <th className="p-4">Title</th>
                            <th className="p-4">Discount</th>
                            <th className="p-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {coupons.map((coupon) => (
                            <tr key={coupon._id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                <td className="p-4 font-mono text-primary font-semibold">{coupon.code}</td>
                                <td className="p-4">{coupon.title}</td>
                                <td className="p-4 font-bold text-green-600">{coupon.discount}</td>
                                <td className="p-4 text-center space-x-2">
                                    <button onClick={() => openModal(coupon)} className="btn btn-sm btn-ghost"><FiEdit /></button>
                                    <button onClick={() => handleDelete(coupon._id)} className="btn btn-sm btn-ghost text-red-500"><FiTrash2 /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add/Edit Modal */}
            <Modal isOpen={modalIsOpen} onRequestClose={closeModal} style={customModalStyles} contentLabel="Coupon Form Modal">
                <form onSubmit={handleSubmit(onSubmit)} className="bg-background dark:bg-gray-800 p-8 rounded-lg w-full max-w-lg">
                    <h2 className="text-2xl font-bold mb-6 text-text">{selectedCoupon ? 'Edit Coupon' : 'Add New Coupon'}</h2>
                    <div className="space-y-4">
                        <input {...register("code", { required: "Coupon code is required" })} placeholder="Coupon Code (e.g., VELOCITY15)" className="input input-bordered w-full" />
                        {errors.code && <p className="text-red-500 text-sm">{errors.code.message}</p>}

                        <input {...register("title", { required: "Title is required" })} placeholder="Title (e.g., Weekend Bonanza)" className="input input-bordered w-full" />
                        {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}

                        <input {...register("discount", { required: "Discount is required" })} placeholder="Discount (e.g., 15% OFF)" className="input input-bordered w-full" />
                        {errors.discount && <p className="text-red-500 text-sm">{errors.discount.message}</p>}

                        <select {...register("theme")} className="select select-bordered w-full">
                            <option value="primary">Primary Theme</option>
                            <option value="accent">Accent Theme</option>
                            <option value="default">Default Theme</option>
                        </select>
                    </div>
                    <div className="flex justify-end gap-4 mt-6">
                        <Button type="button" onClick={closeModal} variant="ghost">Cancel</Button>
                        <Button type="submit">Save</Button>
                    </div>
                </form>
            </Modal>
        </motion.div>
    );
};

export default ManageCoupons;
