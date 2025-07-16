import React from 'react';
import { useQuery } from '@tanstack/react-query';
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
    if (isError) return <p className="text-center text-red-500">Error: {error.message}</p>;

    return (
        <div className="p-4">
            <h2 className="text-2xl font-semibold mb-4">✅ Confirmed Bookings</h2>
            {
                confirmedBookings.length === 0 ? (
                    <p>No confirmed bookings found.</p>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {confirmedBookings.map(booking => (
                            <div key={booking._id} className="border p-4 rounded-lg shadow-md">
                                <p><strong>Court:</strong> {booking.courtName}</p>
                                <p><strong>Date:</strong> {booking.bookingDate}</p>
                                <p><strong>Slots:</strong> {booking.slotCount}</p>
                                <p><strong>Status:</strong> <span className="text-green-600 font-bold">{booking.status}</span></p>
                            </div>
                        ))}
                    </div>
                )
            }
        </div>
    );
};

export default ManageConfirmBookings;
