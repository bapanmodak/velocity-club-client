// import React from 'react';
// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { FaUserClock, FaRupeeSign } from 'react-icons/fa';
// import Swal from 'sweetalert2';
// import UseAxiosSecure from '../../../../hooks/UseAxiosSecure';
// // import UseAxiosSecure from '../../../../hooks/UseAxiosSecure';

// const ManageBookingsPage = () => {
//     const axiosSecure = UseAxiosSecure();
//     const queryClient = useQueryClient();

//     // Fetch pending bookings
//     const { data: pendingBookings = [], isLoading, isError, error } = useQuery({
//         queryKey: ['pendingBookings'],
//         queryFn: async () => {
//             const res = await axiosSecure.get('/bookings/pending');
//             return res.data;
//         }
//     });

//     //
//     const { data: Booking = [] } = useQuery({
//         queryKey: ['pendingBookings'],
//         queryFn: async () => {
//             const res = await axiosSecure.get('/bookings/pending');
//             return res.data;
//         }
//     });

//     console.log(pendingBookings);

//     const handleAccept = () => {
//         alert("hello")
//     }
//     const handleReject = () => {
//         alert("delete")
//     }

//     if (isLoading) return <p className="text-center mt-10">Loading pending bookings...</p>;
//     if (isError) return <p className="text-red-500 mt-10 text-center">Error: {error.message}</p>;

//     return (

//         <div className="p-6 bg-gray-100 min-h-screen">
//             <h2 className="text-3xl font-bold mb-6 text-center">Manage Pending Bookings</h2>
//             {
//                 pendingBookings.length === 0 ? (
//                     <p className="text-center text-gray-500">No pending bookings found.</p>
//                 ) : (
//                     <div className="overflow-x-auto">
//                         <table className="min-w-full bg-white rounded-xl shadow-md">
//                             <thead>
//                                 <tr className="bg-blue-600 text-white">
//                                     <th className="py-3 px-6">User</th>
//                                     <th className="py-3 px-6">Court</th>
//                                     <th className="py-3 px-6">Date</th>
//                                     <th className="py-3 px-6">Slot</th>
//                                     <th className="py-3 px-6">Sessions</th>
//                                     <th className="py-3 px-6">Amount</th>
//                                     <th className="py-3 px-6">Status</th>
//                                     <th className="py-3 px-6">Action</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {pendingBookings.map((booking) => (
//                                     <tr key={booking._id} className="border-b hover:bg-gray-50 text-center">
//                                         <td className="py-4 px-6">
//                                             {booking.UserName}<br />
//                                             <small>{booking.email}</small>
//                                         </td>
//                                         <td className="py-4 px-6">{booking.courtName} ({booking.courtType})</td>
//                                         <td className="py-4 px-6">{booking.bookingDate}</td>
//                                         <td className="py-4 px-6">{booking.timeSlot}</td>
//                                         <td className="py-4 px-6">{booking.slotCount}</td>
//                                         <td className="py-4 px-6 flex justify-center items-center gap-1 text-green-600 font-semibold">
//                                             <FaRupeeSign className="text-sm" />
//                                             {booking.totalPrice}
//                                         </td>
//                                         <td className="py-4 px-6">
//                                             <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
//                                                 {booking.status}
//                                             </span>
//                                         </td>
//                                         <td className="py-4 px-6 space-x-2">
//                                             <button
//                                                 onClick={handleAccept}
//                                                 className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
//                                             >
//                                                 Accept
//                                             </button>
//                                             <button
//                                                 onClick={handleReject}
//                                                 className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
//                                             >
//                                                 Reject
//                                             </button>
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>
//                 )
//             }
//         </div>
//     );
// };

// export default ManageBookingsPage;

import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import { FiCheckCircle, FiXCircle } from 'react-icons/fi';
import UseAxiosSecure from '../../../../hooks/UseAxiosSecure';

const ManageBookingsPage = () => {
    const axiosSecure = UseAxiosSecure(); // Correct hook call
    const queryClient = useQueryClient();

    // 1. Fetch pending bookings
    const { data: pendingBookings = [], isLoading, error } = useQuery({
        queryKey: ['pendingBookings'],
        queryFn: async () => {
            const res = await axiosSecure.get('/bookings/pending');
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
            queryClient.invalidateQueries({ queryKey: ['pendingBookings'] });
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
                // Call the mutate function here
                updateBookingStatus({ id, status });
            }
        });
    };

    if (isLoading) return <p className="text-center mt-10">Loading...</p>;
    if (error) return <p className="text-red-500 mt-10 text-center">Error: {error.message}</p>;

    return (
        <div className="p-4 bg-background min-h-screen">
            <h2 className="text-3xl font-bold font-display mb-6 text-center text-text">Manage Pending Bookings</h2>

            {pendingBookings.length === 0 ? (
                <p className="text-center text-gray-500 mt-12">No pending bookings found.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white dark:bg-gray-800 rounded-xl shadow-md">
                        <thead className='bg-gray-100 dark:bg-gray-700'>
                            <tr className="text-left text-text">
                                <th className="py-3 px-6">User</th>
                                <th className="py-3 px-6">Court</th>
                                <th className="py-3 px-6">Date</th>
                                <th className="py-3 px-6">Status</th>
                                <th className="py-3 px-6 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pendingBookings.map((booking) => (
                                <tr key={booking._id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                    <td className="py-4 px-6">
                                        <div className='font-semibold'>{booking.userName}</div>
                                        <div className='text-sm text-gray-500'>{booking.email}</div>
                                    </td>
                                    <td className="py-4 px-6">{booking.courtName}</td>
                                    <td className="py-4 px-6">{booking.bookingDate}</td>
                                    <td className="py-4 px-6">
                                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">{booking.status}</span>
                                    </td>
                                    <td className="py-4 px-6 text-center space-x-2 flex items-center justify-end">
                                        <button onClick={() => handleStatusChange(booking._id, 'approved')} className="btn btn-sm bg-green-500 hover:bg-green-600 text-white flex gap-1 items-center py-1 px-2 rounded"><FiCheckCircle /> Accept</button>
                                        <button onClick={() => handleStatusChange(booking._id, 'rejected')} className="btn btn-sm bg-red-500 hover:bg-red-600 text-white flex gap-1 items-center py-1 px-2 rounded"><FiXCircle /> Reject</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ManageBookingsPage;