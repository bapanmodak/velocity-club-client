import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FaUserClock, FaRupeeSign } from 'react-icons/fa';
import Swal from 'sweetalert2';
import UseAxiosSecure from '../../../../hooks/UseAxiosSecure';

const ManageBookingsPage = () => {
    const axiosSecure = UseAxiosSecure();
    const queryClient = useQueryClient();

    // Fetch pending bookings
    const { data: pendingBookings = [], isLoading, isError, error } = useQuery({
        queryKey: ['pendingBookings'],
        queryFn: async () => {
            const res = await axiosSecure.get('/bookings/pending');
            return res.data;
        }
    });



    const handleStatusChange = (id, status) => {
        Swal.fire({
            title: `Are you sure to ${status}?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, ${status}`,
            cancelButtonText: "Cancel"
        }).then((result) => {
            if (result.isConfirmed) {
                updateBookingStatus.mutate({ id, status });
            }
        });
    };

    if (isLoading) return <p className="text-center mt-10">Loading pending bookings...</p>;
    if (isError) return <p className="text-red-500 mt-10 text-center">Error: {error.message}</p>;

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h2 className="text-3xl font-bold mb-6 text-center">Manage Pending Bookings</h2>
            {
                pendingBookings.length === 0 ? (
                    <p className="text-center text-gray-500">No pending bookings found.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-white rounded-xl shadow-md">
                            <thead>
                                <tr className="bg-blue-600 text-white">
                                    <th className="py-3 px-6">User</th>
                                    <th className="py-3 px-6">Court</th>
                                    <th className="py-3 px-6">Date</th>
                                    <th className="py-3 px-6">Slot</th>
                                    <th className="py-3 px-6">Sessions</th>
                                    <th className="py-3 px-6">Amount</th>
                                    <th className="py-3 px-6">Status</th>
                                    <th className="py-3 px-6">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pendingBookings.map((booking) => (
                                    <tr key={booking._id} className="border-b hover:bg-gray-50 text-center">
                                        <td className="py-4 px-6">
                                            {booking.UserName}<br />
                                            <small>{booking.email}</small>
                                        </td>
                                        <td className="py-4 px-6">{booking.courtName} ({booking.courtType})</td>
                                        <td className="py-4 px-6">{booking.bookingDate}</td>
                                        <td className="py-4 px-6">{booking.timeSlot}</td>
                                        <td className="py-4 px-6">{booking.slotCount}</td>
                                        <td className="py-4 px-6 flex justify-center items-center gap-1 text-green-600 font-semibold">
                                            <FaRupeeSign className="text-sm" />
                                            {booking.totalPrice}
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 space-x-2">
                                            <button
                                                onClick={() => handleStatusChange(booking._id, 'accepted')}
                                                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                                            >
                                                Accept
                                            </button>
                                            <button
                                                onClick={() => handleStatusChange(booking._id, 'rejected')}
                                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                                            >
                                                Reject
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )
            }
        </div>
    );
};

export default ManageBookingsPage;
