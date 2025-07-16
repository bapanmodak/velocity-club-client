// import React from 'react';
// import { motion } from 'framer-motion';
// import { FiCopy } from 'react-icons/fi'; // Copy icon-er jonno
// import Swal from 'sweetalert2'; // Alert-er jonno

// // Sample coupon data
// const couponsData = [
//     {
//         discount: "15% OFF",
//         title: "On First Booking",
//         code: "VELOCITY15",
//         bgColor: "bg-primary",
//         textColor: "text-background",
//     },
//     {
//         discount: "20% OFF",
//         title: "Weekend Bonanza",
//         code: "WEEKEND20",
//         bgColor: "bg-accent",
//         textColor: "text-white",
//     },
//     {
//         discount: "10% OFF",
//         title: "Student Discount",
//         code: "STUDENT10",
//         bgColor: "bg-gray-700",
//         textColor: "text-white",
//     }
// ];

// const CouponsSection = () => {

//     // Coupon code copy korar jonno function
//     const handleCopyCode = (code) => {
//         navigator.clipboard.writeText(code);
//         Swal.fire({
//             title: 'Copied!',
//             text: `Coupon code "${code}" has been copied to your clipboard.`,
//             icon: 'success',
//             timer: 2000,
//             showConfirmButton: false,
//         });
//     };

//     // Framer Motion variants
//     const containerVariants = {
//         hidden: { opacity: 0 },
//         visible: {
//             opacity: 1,
//             transition: { staggerChildren: 0.2 }
//         }
//     };

//     const itemVariants = {
//         hidden: { y: 50, opacity: 0 },
//         visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }
//     };

//     return (
//         <div className="py-16 md:py-24 bg-background">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 {/* Section Header */}
//                 <motion.div
//                     initial={{ y: -50, opacity: 0 }}
//                     whileInView={{ y: 0, opacity: 1 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.7 }}
//                     className="text-center mb-12"
//                 >
//                     <h2 className="text-3xl md:text-4xl font-extrabold font-display text-text">
//                         Special Offers & Discounts
//                     </h2>
//                     <p className="mt-4 text-lg text-text/80 max-w-2xl mx-auto">
//                         Use these coupon codes during booking to get exciting discounts on our services.
//                     </p>
//                 </motion.div>

//                 {/* Coupon-gulor Grid Container */}
//                 <motion.div
//                     variants={containerVariants}
//                     initial="hidden"
//                     whileInView="visible"
//                     viewport={{ once: true }}
//                     className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//                 >
//                     {couponsData.map((coupon, index) => (
//                         <motion.div
//                             key={index}
//                             variants={itemVariants}
//                             className="flex flex-col rounded-lg shadow-xl overflow-hidden transform hover:-translate-y-2 transition-transform duration-300"
//                         >
//                             {/* Coupon-er mool ongsho */}
//                             <div className={`p-8 ${coupon.bgColor} ${coupon.textColor} flex-grow`}>
//                                 <h3 className="text-4xl font-extrabold font-display">{coupon.discount}</h3>
//                                 <p className="mt-2 text-xl font-semibold">{coupon.title}</p>
//                             </div>

//                             {/* Coupon code ongsho */}
//                             <div className="bg-background dark:bg-gray-800 p-4 border-t-4 border-dashed border-gray-400">
//                                 <p className="text-sm text-text/70">Use Coupon Code:</p>
//                                 <div className="flex justify-between items-center mt-2">
//                                     <p className="text-lg font-bold font-mono text-primary tracking-widest">{coupon.code}</p>
//                                     <button
//                                         onClick={() => handleCopyCode(coupon.code)}
//                                         className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
//                                         title="Copy Code"
//                                     >
//                                         <FiCopy className="text-text" />
//                                     </button>
//                                 </div>
//                             </div>
//                         </motion.div>
//                     ))}
//                 </motion.div>
//             </div>
//         </div>
//     );
// };

// export default CouponsSection;


import React from 'react';
import { motion } from 'framer-motion';
import { FiCopy } from 'react-icons/fi';
import Swal from 'sweetalert2';
import { useQuery } from '@tanstack/react-query';
import useAxios from '../hooks/useAxios';
import { LoadingSpinner } from './Shared/LoadingSpinner';

// Helper object to map theme names to Tailwind classes
const themeClasses = {
    primary: {
        bgColor: "bg-primary",
        textColor: "text-background",
    },
    accent: {
        bgColor: "bg-accent",
        textColor: "text-white",
    },
    default: {
        bgColor: "bg-gray-700",
        textColor: "text-white",
    }
};

const CouponsSection = () => {
    const axiosInstance = useAxios();

    // Fetching coupon data from the backend
    const { data: coupons = [], isLoading, error } = useQuery({
        queryKey: ['coupons'],
        queryFn: async () => {
            const res = await axiosInstance.get('/coupons');
            return res.data;
        }
    });

    const handleCopyCode = (code) => {
        navigator.clipboard.writeText(code);
        Swal.fire({
            title: 'Copied!',
            text: `Coupon code "${code}" has been copied.`,
            icon: 'success',
            timer: 2000,
            showConfirmButton: false,
        });
    };

    // Framer Motion variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { y: 50, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }
    };

    if (isLoading) return <LoadingSpinner />
    if (error) return <p className="text-center text-red-500 py-24">Failed to load coupons.</p>;

    return (
        <div className="py-16 md:py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-extrabold font-display text-text">
                        Special Offers & Discounts
                    </h2>
                    <p className="mt-4 text-lg text-text/80 max-w-2xl mx-auto">
                        Use these coupon codes during booking to get exciting discounts on our services.
                    </p>
                </motion.div>

                {/* Coupon-gulor Grid Container */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {coupons.map((coupon, index) => {
                        const styles = themeClasses[coupon.theme] || themeClasses.default;
                        return (
                            <motion.div
                                key={coupon._id || index}
                                variants={itemVariants}
                                className="flex flex-col rounded-lg shadow-xl overflow-hidden transform hover:-translate-y-2 transition-transform duration-300"
                            >
                                <div className={`p-8 ${styles.bgColor} ${styles.textColor} flex-grow`}>
                                    <h3 className="text-4xl font-extrabold font-display">{coupon.discount} % off</h3>
                                    <p className="mt-2 text-xl font-semibold">{coupon.title}</p>
                                </div>
                                <div className="bg-background dark:bg-gray-800 p-4 border-t-4 border-dashed border-gray-400">
                                    <p className="text-sm text-text/70">Use Coupon Code:</p>
                                    <div className="flex justify-between items-center mt-2">
                                        <p className="text-lg font-bold font-mono text-primary tracking-widest">{coupon.code}</p>
                                        <button
                                            onClick={() => handleCopyCode(coupon.code)}
                                            className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                                            title="Copy Code"
                                        >
                                            <FiCopy className="text-text" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </div>
    );
};

export default CouponsSection;
