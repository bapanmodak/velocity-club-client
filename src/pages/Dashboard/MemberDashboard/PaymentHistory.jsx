import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { FiDollarSign, FiCalendar, FiHash, FiCreditCard, FiList, FiGrid } from 'react-icons/fi';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';


const PaymentHistory = () => {
    const { user, loading: authLoading } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [layout, setLayout] = useState('table'); // 'table' or 'card'

    const { data: payments = [], isLoading, error } = useQuery({
        queryKey: ['payment-history', user?.email],
        enabled: !authLoading && !!user?.email,
        queryFn: async () => {
            // FIX: Backend is secure, no need to send email in query
            const res = await axiosSecure.get('/payments');
            return res.data;
        }
    });

    if (isLoading || authLoading) {
        return <div className="text-center mt-10"><span className="loading loading-spinner loading-lg"></span></div>;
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
            {/* Page Header with Layout Toggle Button */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-display text-text">Payment History</h1>
                    <p className="mt-2 text-text/80">Here is a record of all your successful payments.</p>
                </div>
                <div className="p-1 bg-gray-200 dark:bg-gray-700 rounded-lg">
                    <button onClick={() => setLayout('table')} className={`px-3 py-1 rounded-md ${layout === 'table' ? 'bg-primary text-white' : 'text-text'}`}><FiList /></button>
                    <button onClick={() => setLayout('card')} className={`px-3 py-1 rounded-md ${layout === 'card' ? 'bg-primary text-white' : 'text-text'}`}><FiGrid /></button>
                </div>
            </div>

            {payments.length === 0 ? (
                <div className="text-center py-16"><p className="text-gray-500">You have not made any payments yet.</p></div>
            ) : (
                <AnimatePresence mode="wait">
                    {layout === 'table' ? (
                        // =================== TABLE VIEW ===================
                        <motion.div key="table" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <div className="overflow-x-auto bg-background rounded-lg shadow-md">
                                <table className="table w-full">
                                    <thead className="bg-gray-100 dark:bg-gray-800">
                                        <tr className="text-left text-text">
                                            <th className="p-4">#</th>
                                            <th className="p-4">Transaction ID</th>
                                            <th className="p-4">Amount</th>
                                            <th className="p-4">Payment Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {payments.map((payment, index) => (
                                            <tr key={payment._id} className="border-b dark:border-gray-700">
                                                <td className="p-4 font-semibold">{index + 1}</td>
                                                <td className="p-4 font-mono text-sm text-gray-500">{payment.transactionId}</td>
                                                <td className="p-4 font-semibold text-lg text-green-600">₹{payment.amount}</td>
                                                <td className="p-4">{new Date(payment.paidAt).toLocaleDateString('en-GB')}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    ) : (
                        // =================== CARD VIEW ===================
                        <motion.div
                            key="card"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {payments.map((payment) => (
                                <div key={payment._id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-5 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <span className="font-bold text-2xl text-green-500">₹{payment.amount}</span>
                                        <span className="capitalize inline-flex items-center gap-2 bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded-full dark:bg-blue-900 dark:text-blue-300">
                                            <FiCreditCard /> {payment.paymentMethod}
                                        </span>
                                    </div>
                                    <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                                        <p className="flex items-center gap-2"><FiHash /> {payment.transactionId}</p>
                                        <p className="flex items-center gap-2"><FiCalendar /> {new Date(payment.paidAt).toLocaleString('en-GB')}</p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            )}
        </motion.div>
    );
};

export default PaymentHistory;
