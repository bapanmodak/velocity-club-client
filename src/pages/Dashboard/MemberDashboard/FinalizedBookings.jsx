// import React from 'react';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import { useQuery } from '@tanstack/react-query';

// const FinalizedBookings = () => {
//     const { user } = useAuth();
//     const axiosSecure = useAxiosSecure();

//     const { data: finalizedBookings = [] } = useQuery({
//         queryKey: ["payment done"],
//         queryFn: async () => {
//             const res = await axiosSecure.get(`/bookings?email=${user.email}`, user.email);
//             return res.send;
//         }
//     })
//     console.log(finalizedBookings);
//     return (
//         <div>
//             hello
//         </div>
//     );
// };

// export default FinalizedBookings;

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiTag, FiCheckCircle } from 'react-icons/fi';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { LoadingSpinner } from '../../../components/Shared/LoadingSpinner';

const FinalizedBookings = () => {
    const { user } = useAuth(); // sothik hook call
    const axiosSecure = useAxiosSecure();

    // User-er shob booking fetch kora
    const { data: myBookings = [], isLoading, error } = useQuery({
        queryKey: ['my-bookings', user?.email], // user-er email key-te thakbe
        enabled: !!user?.email, // user load howar por-i shudhu API call hobe
        queryFn: async () => {
            // Backend-e path hobe '/my-bookings'
            const res = await axiosSecure.get('/bookings');
            return res.data;
        }
    });

    // Shudhu 'paid' ba 'confirmed' booking-guloke filter kora
    // Apnar backend-e 'paid' ba 'confirmed' konta bebohar korchen, sheta check kore nin
    const confirmedBookings = myBookings.filter(booking => booking.status === 'paid' || booking.status === 'confirmed');

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <p className="text-red-500 mt-10 text-center">Error: {error.message}</p>;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-display text-text">Confirmed Bookings</h1>
                <p className="mt-2 text-text/80">Here are all your finalized and confirmed bookings. Enjoy your game!</p>
            </div>

            {/* Bookings Grid */}
            {confirmedBookings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {confirmedBookings.map((booking) => (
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
                                    <span className="font-semibold text-sm uppercase">Confirmed</span>
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-4 space-y-3 flex-grow">
                                <p className="flex items-center gap-3"><FiTag className="text-primary" /> {booking.courtType}</p>
                                <p className="flex items-center gap-3"><FiCalendar className="text-primary" /> {new Date(booking.bookingDate).toLocaleDateString()}</p>
                                <p className="flex items-center gap-3"><FiClock className="text-primary" /> {booking.timeSlot}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16">
                    <p className="text-gray-500">You have no confirmed bookings yet.</p>
                </div>
            )}
        </motion.div>
    );
};

export default FinalizedBookings;
