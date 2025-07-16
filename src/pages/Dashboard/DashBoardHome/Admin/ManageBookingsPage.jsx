import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import { FiCheckCircle, FiXCircle, FiCalendar, FiClock, FiUser, FiMapPin, FiDollarSign, FiAlertCircle } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { LoadingSpinner } from '../../../../components/Shared/LoadingSpinner';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';

const ManageBookingsPage = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();

    // 1. Fetch pending bookings (Only one query is needed)
    const { data: pendingBookings = [], isLoading, error } = useQuery({
        queryKey: ['MyPendingBookings'],
        queryFn: async () => {
            const res = await axiosSecure.get('/bookings/pending/user');
            return res.data;
        }
    });

    // 2. Booking status update mutation
    const { mutate: updateBookingStatus } = useMutation({
        mutationFn: async ({ id, status }) => {
            if (status === "approved") {
                return axiosSecure.patch(`/bookings/approve/${id}`);
            }
            if (status === 'rejected') {
                return axiosSecure.delete(`/bookings/${id}`);
            }
        },
        onSuccess: (data, variables) => {
            Swal.fire('Success!', `Booking has been ${variables.status}.`, 'success');
            queryClient.invalidateQueries({ queryKey: ['MyPendingBookings'] });
        },
        onError: (err) => {
            Swal.fire('Error!', err.message || 'Failed to update status.', 'error');
        }
    });

    // 3. Handle function for buttons
    const handleStatusChange = (id, status) => {
        const actionText = status === 'approved' ? 'approve' : 'reject';
        Swal.fire({
            title: `Are you sure you want to ${actionText}?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, ${actionText} it!`,
            cancelButtonText: "No, cancel"
        }).then((result) => {
            if (result.isConfirmed) {
                updateBookingStatus({ id, status });
            }
        });
    };

    if (isLoading) return <LoadingSpinner />;
    if (error) return <p className="text-red-500 mt-10 text-center">Error: {error.message}</p>;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="p-6 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800"
        >
            {/* Page Header */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold font-display text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text mb-2">
                    Manage Pending Bookings
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                    Total Pending: <span className="font-semibold text-blue-600 dark:text-blue-400">{pendingBookings.length}</span>
                </p>
            </div>

            {pendingBookings.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16"
                >
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-12 max-w-md mx-auto">
                        <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <FiAlertCircle className="text-white text-3xl" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                            No Pending Bookings
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                            All bookings have been processed or no new bookings are pending approval.
                        </p>
                    </div>
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {pendingBookings.map((booking, index) => (
                        <motion.div
                            key={booking._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700 overflow-hidden"
                        >
                            {/* Card Header */}
                            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 text-white">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                                            <FiUser className="text-white text-lg" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">{booking.userName}</h3>
                                            <p className="text-blue-100 text-sm">{booking.email}</p>
                                        </div>
                                    </div>
                                    <div className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold capitalize">
                                        {booking.status}
                                    </div>
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-6 space-y-4">
                                {/* Court Info */}
                                <div className="flex items-start space-x-3">
                                    <FiMapPin className="text-purple-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-gray-900 dark:text-white">
                                            {booking.courtName}
                                        </h4>
                                        <p className="text-sm text-gray-600 dark:text-gray-300">
                                            {booking.courtType}
                                        </p>
                                    </div>
                                </div>

                                {/* Date & Time */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex items-center space-x-2">
                                        <FiCalendar className="text-green-500 flex-shrink-0" />
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-300">Date</p>
                                            <p className="font-semibold text-gray-900 dark:text-white text-sm">
                                                {booking.bookingDate}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <FiClock className="text-blue-500 flex-shrink-0" />
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-300">Time</p>
                                            <p className="font-semibold text-gray-900 dark:text-white text-sm">
                                                {booking.timeSlot}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Sessions & Price */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600 dark:text-gray-300">Sessions</p>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            {booking.slotCount} session(s)
                                        </p>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <FiDollarSign className="text-green-500 flex-shrink-0" />
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-300">Total</p>
                                            <p className="font-bold text-green-600 dark:text-green-400 text-lg">
                                                ₹{booking.totalPrice}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Card Footer - Action Buttons */}
                            <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                                <div className="flex space-x-3">
                                    <button
                                        onClick={() => handleStatusChange(booking._id, 'approved')}
                                        className="flex-1 py-2 px-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
                                    >
                                        <FiCheckCircle className="text-lg" />
                                        <span>Accept</span>
                                    </button>

                                    <button
                                        onClick={() => handleStatusChange(booking._id, 'rejected')}
                                        className="flex-1 py-2 px-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
                                    >
                                        <FiXCircle className="text-lg" />
                                        <span>Reject</span>
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </motion.div>
    );
};

export default ManageBookingsPage;