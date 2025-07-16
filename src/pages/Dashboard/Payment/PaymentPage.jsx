// import React, { useState, useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { useForm } from 'react-hook-form';
// import Swal from 'sweetalert2';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import Button from '../../../components/Shared/Button';
// import { motion } from 'framer-motion';

// const PaymentPage = () => {
//     const { user } = useAuth();
//     const axiosSecure = useAxiosSecure();
//     const navigate = useNavigate();
//     const location = useLocation();

//     // ApprovedBookingsPage theke pathano data grohon
//     const bookingInfo = location.state?.bookingInfo;

//     // State management
//     const [couponCode, setCouponCode] = useState('');
//     const [discount, setDiscount] = useState(0);
//     const [finalPrice, setFinalPrice] = useState(bookingInfo?.totalPrice || 0);

//     // Jodi kono booking info na thake, user-ke firiye dewa
//     useEffect(() => {
//         if (!bookingInfo) {
//             Swal.fire('Error', 'No booking information found. Please try again.', 'error');
//             navigate('/dashboard/approveBookings');
//         } else {
//             setFinalPrice(bookingInfo.totalPrice);
//         }
//     }, [bookingInfo, navigate]);

//     // Coupon apply korar logic
//     const handleApplyCoupon = async () => {
//         if (!couponCode) {
//             return Swal.fire('Oops...', 'Please enter a coupon code.', 'warning');
//         }
//         try {
//             // Backend-e coupon validate korar jonno request
//             // const res = await axiosSecure.post('/validate-coupon', { code: couponCode });
//             // const discountPercentage = res.data.discount;

//             // ============ DEVELOPMENT-ER JONNO SAMPLE LOGIC ============
//             let discountPercentage = 0;
//             if (couponCode === 'VELOCITY15') {
//                 discountPercentage = 15;
//             } else {
//                 return Swal.fire('Invalid Coupon', 'The coupon code is not valid.', 'error');
//             }
//             // ========================================================

//             const discountAmount = (bookingInfo.totalPrice * discountPercentage) / 100;
//             setDiscount(discountAmount);
//             setFinalPrice(bookingInfo.totalPrice - discountAmount);

//             Swal.fire('Applied!', `You got a ${discountPercentage}% discount!`, 'success');

//         } catch (error) {
//             Swal.fire('Error', 'Invalid coupon code or server error.', 'error');
//         }
//     };

//     // Payment-er form submit korar logic
//     const handlePayment = async (e) => {
//         e.preventDefault();

//         // Step 1: Ekhane Payment Gateway-er (e.g., Stripe) logic thakbe
//         // Payment successful hole, amra ekta transactionId pabo
//         const transactionId = `pi_${Math.random().toString(36).substr(2, 9)}`; // Sample transaction ID

//         // Step 2: Amader database-e payment-er tothyo save kora
//         const paymentInfo = {
//             email: user.email,
//             bookingId: bookingInfo._id,
//             transactionId: transactionId,
//             price: finalPrice,
//             date: new Date(),
//         };

//         try {
//             await axiosSecure.post('/payments', paymentInfo);

//             Swal.fire({
//                 title: 'Payment Successful!',
//                 text: 'Your booking is confirmed.',
//                 icon: 'success',
//                 confirmButtonText: 'Done'
//             });

//             navigate('/dashboard/my-bookings'); // User-ke booking page-e pathiye dewa

//         } catch (error) {
//             Swal.fire('Payment Failed', 'Something went wrong while confirming your payment.', 'error');
//         }
//     };


//     return (
//         <div className="min-h-screen bg-background p-4 sm:p-8 flex items-center justify-center">
//             <motion.div
//                 initial={{ opacity: 0, y: 50 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6 }}
//                 className="w-full max-w-2xl"
//             >
//                 <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
//                     <h2 className="text-3xl font-bold text-center mb-2 font-display text-text">Complete Your Payment</h2>
//                     <p className="text-center text-text/70 mb-8">Review your booking details and proceed to payment.</p>

//                     {/* Coupon Section */}
//                     <div className="flex gap-2 mb-8">
//                         <input
//                             type="text"
//                             placeholder="Enter Coupon Code"
//                             value={couponCode}
//                             onChange={(e) => setCouponCode(e.target.value)}
//                             className="input input-bordered w-full"
//                         />
//                         <Button onClick={handleApplyCoupon} variant="primary">Apply</Button>
//                     </div>

//                     {/* Payment Form */}
//                     <form onSubmit={handlePayment} className="space-y-4">
//                         {/* Read-only fields */}
//                         <div>
//                             <label className="label"><span className="label-text">Email</span></label>
//                             <input type="text" value={user?.email || ''} readOnly className="input input-bordered w-full bg-gray-100 dark:bg-gray-700" />
//                         </div>
//                         <div>
//                             <label className="label"><span className="label-text">Court Type</span></label>
//                             <input type="text" value={bookingInfo?.courtType || ''} readOnly className="input input-bordered w-full bg-gray-100 dark:bg-gray-700" />
//                         </div>
//                         <div>
//                             <label className="label"><span className="label-text">Date & Slot</span></label>
//                             <input type="text" value={`${bookingInfo?.bookingDate || ''} at ${bookingInfo?.timeSlot || ''}`} readOnly className="input input-bordered w-full bg-gray-100 dark:bg-gray-700" />
//                         </div>

//                         {/* Price Details */}
//                         <div className="pt-4 space-y-2">
//                             <div className="flex justify-between text-lg">
//                                 <span>Original Price:</span>
//                                 <span>₹{bookingInfo?.totalPrice}</span>
//                             </div>
//                             {discount > 0 && (
//                                 <div className="flex justify-between text-lg text-green-500">
//                                     <span>Coupon Discount:</span>
//                                     <span>- ₹{discount.toFixed(2)}</span>
//                                 </div>
//                             )}
//                             <div className="flex justify-between text-2xl font-bold pt-2 border-t mt-2">
//                                 <span>Total Payable:</span>
//                                 <span className="text-primary">₹{finalPrice.toFixed(2)}</span>
//                             </div>
//                         </div>

//                         {/* Submit Button */}
//                         <div className="pt-6">
//                             <Button type="submit" className="w-full text-lg" variant="accent">
//                                 Pay Now
//                             </Button>
//                         </div>
//                     </form>
//                 </div>
//             </motion.div>
//         </div>
//     );
// };

// export default PaymentPage;


import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import React from 'react';
import PaymentForm from './PaymentForm';

const stripePromise = loadStripe(import.meta.env.VITE_payment_key)

const PaymentPage = () => {
    return (
        <div>
            <Elements stripe={stripePromise}>
                <PaymentForm />
            </Elements>
        </div>
    );
};

export default PaymentPage;
