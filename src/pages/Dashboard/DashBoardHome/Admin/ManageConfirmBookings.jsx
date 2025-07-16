import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin, FiClock, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import useAuth from '../../../../hooks/useAuth';
import { LoadingSpinner } from '../../../../components/Shared/LoadingSpinner';

const ManageConfirmBookings = () => {
    const axiosSecure = useAxiosSecure();
    const { user, loading } = useAuth();

    const { data: confirmedBookings = [], isLoading, isError, error } = useQuery({
        queryKey: ['confirmedBookings', user?.email],
        enabled: !!user?.email && !loading,
        queryFn: async () => {
            const res = await axiosSecure.get(`/bookings/confirm/user`);
            return res.data;
        },
    });
    console.log(confirmedBookings);

    if (isLoading) return <LoadingSpinner />
    if (isError) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-6">
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-red-200 dark:border-red-800 p-8 max-w-md mx-auto text-center">
                    <FiAlertCircle className="text-red-500 text-5xl mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-red-700 dark:text-red-400 mb-2">Error Loading Bookings</h3>
                    <p className="text-red-600 dark:text-red-300">{error.message}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-7xl mx-auto"
            >
                {/* Header */}
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-extrabold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-4"
                    >
                        ✅ Confirmed Bookings
                    </motion.h2>
                    <p className="text-gray-600 dark:text-gray-300 text-lg">
                        Your successfully confirmed court reservations
                    </p>
                </div>

                {/* Bookings Content */}
                {confirmedBookings.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-16"
                    >
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-12 max-w-md mx-auto">
                            <div className="text-6xl mb-6">📅</div>
                            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                                No Confirmed Bookings
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-lg">
                                You don't have any confirmed bookings yet. Make a reservation to get started!
                            </p>
                        </div>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {confirmedBookings.map((booking, index) => (
                            <motion.div
                                key={booking._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-200 dark:border-gray-700"
                            >
                                {/* Card Header */}
                                <div className="bg-gradient-to-r from-green-500 to-blue-600 p-4 text-white relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10"></div>
                                    <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full translate-y-8 -translate-x-8"></div>
                                    <div className="relative z-10 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <FiMapPin className="text-xl" />
                                            <span className="font-bold text-lg">{booking.courtName}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <FiCheckCircle className="text-green-200" />
                                        </div>
                                    </div>
                                </div>

                                {/* Card Content */}
                                <div className="p-6">
                                    <div className="space-y-4">
                                        {/* Date */}
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                                                <FiCalendar className="text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">Booking Date</p>
                                                <p className="font-semibold text-gray-800 dark:text-gray-200">
                                                    {new Date(booking.bookingDate).toLocaleDateString('en-US', {
                                                        weekday: 'long',
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Slots */}
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                                                <FiClock className="text-purple-600 dark:text-purple-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">Time Slots</p>
                                                <p className="font-semibold text-gray-800 dark:text-gray-200">
                                                    {booking.slotCount} {booking.slotCount === 1 ? 'slot' : 'slots'}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Status */}
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                                                <FiCheckCircle className="text-green-600 dark:text-green-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                                                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300">
                                                    {booking.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Card Footer */}
                                <div className="bg-gray-50 dark:bg-gray-700/50 px-6 py-4">
                                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                                        <span>Booking ID</span>
                                        <span className="font-mono text-xs bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded">
                                            {booking._id.slice(-8)}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Stats Summary */}
                {confirmedBookings.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="mt-12 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6"
                    >
                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">
                            Booking Summary
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                    {confirmedBookings.length}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Total Bookings
                                </div>
                            </div>
                            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                                    {confirmedBookings.reduce((total, booking) => total + booking.slotCount, 0)}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Total Slots
                                </div>
                            </div>
                            <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                    {new Set(confirmedBookings.map(booking => booking.courtName)).size}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Different Courts
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

export default ManageConfirmBookings;