import React, { useEffect, useState } from 'react';
import { FaRegCalendarAlt, FaRupeeSign, FaTimes, FaCalendarAlt, FaClock, FaPlus, FaMinus, FaMapMarkerAlt } from 'react-icons/fa';
import { MdSportsTennis } from 'react-icons/md';
import { HiSparkles } from 'react-icons/hi';
import { useForm } from 'react-hook-form';
import ReactModal from 'react-modal';
import Button from '../../components/Shared/Button';
import { useLocation, useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';




const CourtsCard = ({ court }) => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { name, type, image, pricePerSession, availableSlots } = court;
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [slotCount, setSlotCount] = useState(1);
    const [totalPrice, setTotalPrice] = useState(0);
    const { register, handleSubmit, formState: { errors }, setValue } = useForm();
    const [selectTimeSlot, setSelectTimeSlot] = useState("");
    const axiosSecure = useAxiosSecure();
    const location = useLocation();
    const from = location.state?.from || "/"

    useEffect(() => {
        setTotalPrice(slotCount * pricePerSession);
        setValue('slotCount', slotCount);
    }, [slotCount, pricePerSession, setValue]);

    const handleIncrease = () => setSlotCount(prev => prev + 1);
    const handleDecrease = () => {
        if (slotCount > 1) setSlotCount(prev => prev - 1);
    };

    const handleOpenModal = () => {
        if (!user) {
            navigate("/login")
        }
        setModalIsOpen(true)
    }

    const handleCloseModal = () => {
        setModalIsOpen(false);
        setSlotCount(1);
    };

    const onSubmit = (data) => {

        if (!selectTimeSlot) {
            alert("Please select a time slot first!");
            return;
        }

        const formData = {
            ...data,
            totalPrice,
            timeSlot: selectTimeSlot,
            courtName: name,
            courtType: type,
            bookingApplyDate: new Date().toLocaleString(),
            email: user.email,
            UserName: user.displayName,
            status: "pending",
        }

        axiosSecure.post("/bookings", formData)
            .then(() => {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Apply successful, Your booking is pending.",
                    showConfirmButton: false,
                    timer: 1500
                });
                console.log("Form submitted ✅", formData);
                navigate(from)
                handleCloseModal();
            })
            .catch(error => {
                Swal.fire({
                    position: "top-end",
                    icon: "error",
                    title: error?.response?.data?.message || error.message || "Something went wrong",
                    showConfirmButton: false,
                    timer: 1500
                });
            })
    };

    const handleSlotToggle = (e) => {
        setSelectTimeSlot(e.target.value)
        console.log(e.target.value);
    }

    return (
        <div className="group bg-white shadow-lg rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
            {/* Image Container with Overlay */}
            <div className="relative overflow-hidden">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                    <HiSparkles className="text-yellow-500 text-xl" />
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">{name}</h2>
                    <div className="flex items-center gap-1 text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                        <MdSportsTennis className="text-lg" />
                        <span className="text-sm font-medium">{type}</span>
                    </div>
                </div>

                {/* Time Slot Selection */}
                <div className="mb-6">
                    <label className=" text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                        <FaClock className="text-purple-500" />
                        Select Time Slot
                    </label>
                    <select
                        onChange={handleSlotToggle}
                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all duration-300 bg-gray-50 hover:bg-white"
                    >
                        <option value="">-- Choose your preferred time --</option>
                        {availableSlots.map((slot, idx) => (
                            <option key={idx} value={slot}>
                                {slot}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Price Display */}
                <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                    <div className="flex items-center justify-between">
                        <span className="text-gray-600 font-medium">Price per session</span>
                        <div className="flex items-center gap-1 text-2xl font-bold text-green-600">
                            <FaRupeeSign className="text-lg" />
                            {pricePerSession}
                        </div>
                    </div>
                </div>

                {/* Book Now Button */}
                <Button onClick={handleOpenModal}
                    disabled={!selectTimeSlot}
                    className="w-full text-lg py-4">
                    <span className="flex items-center justify-center gap-2">
                        <FaCalendarAlt />
                        Book Now
                    </span>
                </Button>

                {/* Modal */}
                <ReactModal
                    isOpen={modalIsOpen}
                    onRequestClose={handleCloseModal}
                    contentLabel="Court Booking Modal"
                >
                    <motion.div
                        key="modal"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                        {/* Modal Header */}
                        <div className="flex justify-between items-center p-6 border-b border-gray-200">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                                    <MdSportsTennis className="text-blue-600" />
                                    {name}
                                </h3>
                                <p className="text-gray-600 mt-1">Complete your booking</p>
                            </div>
                            <button
                                onClick={handleCloseModal}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
                            >
                                <FaTimes className=" text-gray-500 text-xl" />
                            </button>
                        </div>

                        {/* Court Info */}
                        <div className="p-3 md:p-6 bg-gradient-to-r from-blue-50 to-purple-50 mx-6 mt-6 rounded-xl border border-blue-200">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-blue-600 rounded-full">
                                    <MdSportsTennis className="text-white text-xl" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-800">Court Type</h4>
                                    <p className="text-blue-600 font-medium">{type}</p>
                                </div>
                            </div>
                        </div>

                        {/* Booking Form */}
                        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-3 md:space-y-6">
                            {/* Date Input */}
                            <div className=" space-y-2 md:space-y-6">
                                <label className=" text-sm font-semibold text-gray-700 flex items-center gap-2">
                                    <FaRegCalendarAlt className="text-purple-500" />
                                    Select Date
                                </label>
                                <input
                                    type="date"
                                    {...register("bookingDate", { required: "Date is required" })}
                                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all duration-300 mb-2"
                                />
                                {errors.bookingDate && (
                                    <p className="text-red-500 text-sm mt-1">{errors.bookingDate.message}</p>
                                )}
                            </div>

                            {/* Session Count */}
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-gray-700">
                                    Number of Sessions
                                </label>
                                <div className="flex items-center justify-center gap-4 p-4 bg-gray-50 rounded-xl mb-2">
                                    <button
                                        type="button"
                                        onClick={handleDecrease}
                                        className="p-1 md:p-3 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors duration-200 shadow-lg hover:shadow-xl"
                                    >
                                        <FaMinus className="text-lg" />
                                    </button>
                                    <span className="text-2xl font-bold text-gray-800 min-w-[3rem] text-center">
                                        {slotCount}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={handleIncrease}
                                        className="p-1 md:p-3 bg-green-500 hover:bg-green-600 text-white rounded-full transition-colors duration-200 shadow-lg hover:shadow-xl"
                                    >
                                        <FaPlus className="text-lg" />
                                    </button>
                                </div>
                                <input
                                    type="hidden"
                                    {...register("slotCount", { required: "Choose one or above" })}
                                />
                            </div>

                            {/* Selected Time Slot Display */}
                            {selectTimeSlot && (
                                <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200">
                                    <div className="flex items-center gap-2">
                                        <FaClock className="text-purple-500" />
                                        <span className="font-semibold text-gray-700">Selected Time:</span>
                                        <span className="text-purple-600 font-bold">{selectTimeSlot}</span>
                                    </div>
                                </div>
                            )}

                            {/* Price Summary */}
                            <div className="p-4 md:p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                                <div className="flex items-center justify-between">
                                    <span className="text-lg font-semibold text-gray-700">Total Amount</span>
                                    <div className="flex items-center gap-1 text-3xl font-bold text-green-600">
                                        <FaRupeeSign className="text-2xl" />
                                        {totalPrice}
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600 md:mt-2">
                                    {slotCount} session{slotCount > 1 ? 's' : ''} × ₹{pricePerSession}
                                </p>
                            </div>

                            {/* Submit Button */}
                            <Button type="submit" className="w-full text-lg py-4">
                                <span className="flex items-center justify-center gap-2">
                                    <FaCalendarAlt />
                                    Confirm Booking
                                </span>
                            </Button>
                        </form>
                    </motion.div>
                </ReactModal>
            </div>
        </div>
    );
};

// Demo component with sample data
// const CourtsCard = () => {
//     const sampleCourt = {
//         name: "Premium Tennis Court",
//         type: "Tennis",
//         image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
//         pricePerSession: 500,
//         availableSlots: ["9:00 AM - 10:00 AM", "10:00 AM - 11:00 AM", "2:00 PM - 3:00 PM", "4:00 PM - 5:00 PM", "6:00 PM - 7:00 PM"]
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8">
//             <div className="max-w-md mx-auto">
//                 <CourtsCard court={sampleCourt} />
//             </div>
//         </div>
//     );
// };

export default CourtsCard;