import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import React, { useState } from 'react';
import Button from '../../../components/Shared/Button';
import { useNavigate, useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { AArrowDown } from 'lucide-react';
import useAuth from '../../../hooks/useAuth';
import Swal from 'sweetalert2';
import { LoadingSpinner } from '../../../components/Shared/LoadingSpinner';

const CARD_OPTIONS = {
    style: {
        base: {
            iconColor: '#6366F1',
            color: '#1F2937',
            fontWeight: '500',
            fontFamily: 'Inter, sans-serif',
            fontSize: '16px',
            fontSmoothing: 'antialiased',
            '::placeholder': {
                color: '#9CA3AF',
            },
        },
        invalid: {
            iconColor: '#EF4444',
            color: '#EF4444',
        },
    },
};

const PaymentForm = () => {
    const stripe = useStripe();
    const elements = useElements();
    const { bookingId } = useParams();
    const axiosSecure = useAxiosSecure()
    const { user } = useAuth()
    const navigate = useNavigate();

    const [error, setError] = useState();

    const { data: bookingInfo = [], isPending } = useQuery({
        queryKey: ['bookings', bookingId],
        queryFn: async () => {
            const res = await axiosSecure.get(`/bookings/${bookingId}`)
            return res.data;
        }
    })
    if (isPending) {
        return <LoadingSpinner />
    }
    const amount = bookingInfo.totalPrice;
    const amountInCents = amount * 100;

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        const card = elements.getElement(CardElement);

        if (!card) {
            return;
        }

        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card
        })

        if (error) {
            setError(error.message)
        }
        else {
            setError('')
            console.log('payment method', paymentMethod);
        }

        // create payment intent
        const res = await axiosSecure.post("/create-payment-intent", {
            amountInCents,
            bookingId
        })

        const clientSecret = res.data.clientSecret;

        const result = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements.getElement(CardElement),
                billing_details: {
                    name: user.displayName,
                    email: user.email
                }
            }
        })

        if (result.error) {
            setError(result.error.message);

        }
        else {
            setError('')
            if (result.paymentIntent.status === "succeeded") {
                console.log('payment successful');
                console.log(result);

                const paymentData = {
                    bookingId,
                    email: user.email,
                    amount,
                    transactionId: result.paymentIntent.id,
                    paymentMethod: result.paymentIntent.payment_method_types,
                }

                const paymentRes = await axiosSecure.post("/payments", paymentData);

                if (paymentRes.data.insertedId) {
                    await Swal.fire({
                        icon: 'success',
                        title: 'Payment successful!',
                        html: `<strong> Transaction ID:  </strong> <code> ${result.paymentIntent.id} </code>`,
                        confirmButtonText: 'Go To My Bookings'
                    })
                    navigate('/dashboard/approveBookings')
                }
            }
        }


    };

    return (
        <div className="max-w-md mx-auto bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-gray-100">Complete Payment</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 shadow-sm focus-within:ring-2 ring-indigo-500">
                    <CardElement options={CARD_OPTIONS} />
                </div>

                <Button
                    type="submit"
                    disabled={!stripe}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white transition duration-300 ease-in-out"
                >
                    Pay ${amount}
                </Button>
                {error && <p className='text-red-500'>{error}</p>}
            </form>
        </div>
    );
};

export default PaymentForm;
