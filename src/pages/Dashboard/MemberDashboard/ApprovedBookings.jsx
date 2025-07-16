import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import Swal from 'sweetalert2';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiTag, FiCreditCard, FiXCircle, FiCheckCircle } from 'react-icons/fi';
import Button from '../../../components/Shared/Button';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';
import { FaRupeeSign } from 'react-icons/fa';
import { LoadingSpinner } from '../../../components/Shared/LoadingSpinner';

const ApprovedBookingsPage = () => {
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    // 1. User-er shob booking fetch kora
    const { data: myBookings = [], isLoading, error } = useQuery({
        queryKey: ['my-bookings', user?.email],
        queryFn: async () => {
            // Backend-e path hobe '/my-bookings', '/myBookings' noy
            const res = await axiosSecure.get('/myBookings');
            return res.data;
        }
    });

    // 2. Booking cancel korar jonno mutation
    const cancelMutation = useMutation({
        mutationFn: async (bookingId) => {
            return axiosSecure.delete(`/bookings/${bookingId}`);
        },
        onSuccess: () => {
            Swal.fire({
                title: 'Cancelled!',
                text: 'Your booking has been successfully cancelled.',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });
            // List auto-update korar jonno query invalidate kora
            queryClient.invalidateQueries({ queryKey: ['my-bookings'] });
        },
        onError: (err) => {
            Swal.fire('Error!', err.message || 'Failed to cancel booking.', 'error');
        }
    });

    const handlePay = (id) => {
        console.log(id);
        navigate(`/dashboard/paymentPage/${id}`)
    }

    const handleCancel = (bookingId) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to cancel this approved booking?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, cancel it!'
        }).then((result) => {
            if (result.isConfirmed) {
                cancelMutation.mutate(bookingId);
            }
        });
    };

    // 3. Shudhu approved booking-guloke filter kora
    const approvedBookings = myBookings.filter(booking => booking.status === 'approved');
    console.log(approvedBookings);
    if (isLoading) return <LoadingSpinner />;
    if (error) return <p className="text-red-500 mt-10 text-center">Error: {error.message}</p>;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-display text-text">Approved for Payment</h1>
                <p className="mt-2 text-text/80">Your booking requests have been approved. Complete payment to confirm your slots.</p>
            </div>

            {/* Bookings Grid */}
            {approvedBookings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {approvedBookings.map((booking) => (
                        <motion.div
                            key={booking._id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4 }}
                            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg flex flex-col"
                        >
                            {/* Card Header */}
                            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                                <h3 className="font-bold text-lg text-text font-display">{booking.courtName}</h3>
                                <div className="flex items-center gap-2 mt-1 text-green-500">
                                    <FiCheckCircle />
                                    <span className="font-semibold text-sm">Approved</span>
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-4 space-y-3 flex-grow">
                                <p className="flex items-center gap-3"><FiTag className="text-primary" /> {booking.courtType}</p>
                                <p className="flex items-center gap-3"><FiCalendar className="text-primary" /> {new Date(booking.bookingDate).toLocaleDateString()}</p>
                                <p className="flex items-center gap-3"><FiClock className="text-primary" /> {booking.timeSlot}</p>
                                <p className="flex items-center gap-3 text-xl font-bold"><FaRupeeSign className="text-primary" /> {booking.totalPrice}</p>
                            </div>

                            {/* Card Footer with Actions */}
                            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t dark:border-gray-700 flex gap-2">
                                <Button
                                    onClick={() => handlePay(booking._id)}
                                    className="w-full" variant="primary"
                                >
                                    <span className="flex items-center justify-center gap-2"><FiCreditCard /> Pay Now</span>
                                </Button>
                                <Button
                                    onClick={() => handleCancel(booking._id)}
                                    className="w-full" variant="ghost"
                                >
                                    <span className="flex items-center justify-center gap-2 text-red-500"><FiXCircle /> Cancel</span>
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16">
                    <p className="text-gray-500">You have no bookings awaiting payment.</p>
                </div>
            )}
        </motion.div>
    );
};

export default ApprovedBookingsPage;