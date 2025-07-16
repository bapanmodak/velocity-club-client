import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { FiDollarSign, FiCalendar, FiHash, FiCreditCard } from 'react-icons/fi';
import useAuth from '../../../hooks/useAuth'; // sothik naam
import useAxiosSecure from '../../../hooks/useAxiosSecure'; // sothik naam
import { LoadingSpinner } from '../../../components/Shared/LoadingSpinner';

const PaymentHistory = () => {
    const { user } = useAuth(); // sothik hook call
    const axiosSecure = useAxiosSecure();

    const { data: payments = [], isLoading, error } = useQuery({
        queryKey: ['payment-history', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get('/payments');
            return res.data;
        }
    });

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
                <h1 className="text-3xl font-bold font-display text-text">Payment History</h1>
                <p className="mt-2 text-text/80">Here is a record of all your successful payments.</p>
            </div>

            {/* Payment History Table */}
            <div className="overflow-x-auto bg-background rounded-lg shadow-md">
                <table className="table w-full">
                    <thead className="bg-gray-100 dark:bg-gray-800">
                        <tr className="text-left text-text">
                            <th className="p-4">Sl No</th> {/* <-- Notun Serial No. Column */}
                            <th className="p-4">Transaction ID</th>
                            <th className="p-4">Amount</th>
                            <th className="p-4">Payment Date</th>
                            <th className="p-4">Booking ID</th>
                            <th className="p-4">Method</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.length > 0 ? payments.map((payment, index) => ( // <-- index jog kora hoyeche
                            <tr key={payment._id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                <td className="p-4 font-semibold">{index + 1}</td> {/* <-- Serial No. dekhano hochhe */}
                                <td className="p-4 font-mono text-sm text-gray-500">
                                    <div className="flex items-center gap-2"><FiHash /> {payment.transactionId}</div>
                                </td>
                                <td className="p-4 font-semibold text-lg text-green-600">
                                    ₹{payment.amount}
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center gap-2"><FiCalendar /> {new Date(payment.paidAt).toLocaleDateString('en-GB')}</div>
                                </td>
                                <td className="p-4 font-mono text-xs text-gray-400">
                                    {payment.bookingId}
                                </td>
                                <td className="p-4">
                                    {/* DaisyUI chara badge-er moto style */}
                                    <span className="capitalize inline-flex items-center gap-2 bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300">
                                        <FiCreditCard /> {payment.paymentMethod}
                                    </span>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="6" className="text-center p-8 text-gray-500"> {/* <-- colSpan update kora hoyeche */}
                                    You have not made any payments yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
};

export default PaymentHistory;
