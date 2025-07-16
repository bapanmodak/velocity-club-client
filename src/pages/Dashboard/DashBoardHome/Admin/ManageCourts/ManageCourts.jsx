import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import Modal from 'react-modal';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import useAxiosSecure from '../../../../../hooks/useAxiosSecure';
import Button from '../../../../../components/Shared/Button';
import { LoadingSpinner } from '../../../../../components/Shared/LoadingSpinner';

// Modal custom style
const customModalStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50%',
        transform: 'translate(-50%, -50%)',
        border: 'none',
        background: 'transparent',
    },
    overlay: {
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
    },
};

const ManageCourtsPage = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();

    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedCourt, setSelectedCourt] = useState(null);
    // REMOVED: No longer need separate state for slots
    // const [selectedSlots, setSelectedSlots] = useState([]);

    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    // Fetch courts
    const { data: courts = [], isLoading } = useQuery({
        queryKey: ['all-courts'],
        queryFn: async () => {
            const res = await axiosSecure.get('/courts');
            return res.data;
        }
    });

    // Add court
    const addMutation = useMutation({
        mutationFn: async (newCourt) => axiosSecure.post('/courts', newCourt),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['all-courts'] });
            Swal.fire('Added!', 'New court has been added.', 'success');
            closeModal();
        }
    });

    // Update court
    const updateMutation = useMutation({
        mutationFn: async (updatedCourt) => axiosSecure.patch(`/courts/${selectedCourt._id}`, updatedCourt),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['all-courts'] });
            Swal.fire('Updated!', 'Court data has been updated.', 'success');
            closeModal();
        }
    });

    // Delete court
    const deleteMutation = useMutation({
        mutationFn: async (courtId) => axiosSecure.delete(`/courts/${courtId}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['all-courts'] });
            Swal.fire('Deleted!', 'The court has been deleted.', 'success');
        }
    });

    // MODIFIED: Simplified the openModal function
    const openModal = (court = null) => {
        setSelectedCourt(court);
        if (court) {
            // react-hook-form's reset will handle all fields, including availableSlots
            reset(court);
        } else {
            // Reset with default empty values
            reset({
                name: '',
                type: '',
                image: '',
                pricePerSession: '',
                availableSlots: [], // Set default for multi-select
            });
        }
        setModalIsOpen(true);
    };

    const closeModal = () => setModalIsOpen(false);

    // REMOVED: handleSlotChange is no longer needed
    // const handleSlotChange = (e) => { ... };

    // MODIFIED: Simplified the onSubmit function
    const onSubmit = (data) => {
        // The 'data' object from handleSubmit now contains 'availableSlots'
        const formattedData = {
            ...data,
            pricePerSession: parseFloat(data.pricePerSession),
        };

        if (selectedCourt) {
            updateMutation.mutate(formattedData);
        } else {
            addMutation.mutate(formattedData);
        }
    };

    const handleDelete = (courtId) => {
        Swal.fire({
            title: 'Are you sure?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                deleteMutation.mutate(courtId);
            }
        });
    };

    if (isLoading) return <LoadingSpinner />;

    return (
        <div>
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-text">Manage Courts</h1>
                <Button onClick={() => openModal()} className="flex gap-2 ">
                    <FiPlus size={22} className='inline-block' /> Add New Court
                </Button>
            </div>

            {/* Court Cards */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
            >
                {courts.map((court) => (
                    <motion.div
                        key={court._id}
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                        className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden group"
                    >
                        <img src={court.image} alt={court.name} className="h-48 w-full object-cover" />
                        <div className="p-4">
                            <h3 className="text-lg font-bold text-text">{court.name}</h3>
                            <p className="text-sm text-gray-500">{court.type}</p>
                            <p className="text-lg font-semibold text-primary mt-2">₹{court.pricePerSession}</p>
                            <div className="flex justify-end gap-2 mt-4">
                                <button onClick={() => openModal(court)} className="btn btn-sm btn-ghost"><FiEdit /></button>
                                <button onClick={() => handleDelete(court._id)} className="btn btn-sm btn-ghost text-red-500"><FiTrash2 /></button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Modal */}
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                style={customModalStyles}
                contentLabel="Court Form Modal"
                ariaHideApp={false}
            >
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl w-full max-w-xl mx-auto transition-all duration-300"
                >
                    <h2 className="text-3xl font-semibold mb-6 text-center text-gray-800 dark:text-white">
                        {selectedCourt ? 'Edit Court' : 'Add New Court'}
                    </h2>

                    <div className="space-y-5">
                        <input
                            {...register("name", { required: "Court name is required" })}
                            placeholder="Court Name"
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition"
                        />
                        {/* ADDED: Error message display */}
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}

                        <input
                            {...register("type", { required: "Court type is required" })}
                            placeholder="Court Type (e.g., Tennis)"
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition"
                        />
                        {errors.type && <p className="text-red-500 text-sm mt-1">{errors.type.message}</p>}

                        <input
                            {...register("image", { required: "Image URL is required" })}
                            placeholder="Image URL"
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition"
                        />
                        {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image.message}</p>}

                        <input
                            {...register("pricePerSession", { required: "Price is required" })}
                            type="number"
                            placeholder="Price Per Session"
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition"
                        />
                        {errors.pricePerSession && <p className="text-red-500 text-sm mt-1">{errors.pricePerSession.message}</p>}

                        {/* Available Slots Multi-select */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Available Slots
                            </label>
                            {/* MODIFIED: The select element is now registered with react-hook-form */}
                            <select
                                multiple
                                {...register("availableSlots", { required: "Please select at least one slot" })}
                                className="w-full h-40 px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                            >
                                <option value="06:00 AM - 07:00 AM">06:00 AM - 07:00 AM</option>
                                <option value="07:00 AM - 08:00 AM">07:00 AM - 08:00 AM</option>
                                <option value="08:00 AM - 09:00 AM">08:00 AM - 09:00 AM</option>
                                <option value="09:00 AM - 10:00 AM">09:00 AM - 10:00 AM</option>
                                <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
                                <option value="05:00 PM - 06:00 PM">05:00 PM - 06:00 PM</option>
                                <option value="06:00 PM - 07:00 PM">06:00 PM - 07:00 PM</option>
                                <option value="07:00 PM - 08:00 PM">07:00 PM - 08:00 PM</option>
                                <option value="08:00 PM - 09:00 PM">08:00 PM - 09:00 PM</option>
                                <option value="09:00 PM - 10:00 PM">09:00 PM - 10:00 PM</option>
                            </select>
                            {errors.availableSlots && <p className="text-red-500 text-sm mt-1">{errors.availableSlots.message}</p>}
                        </div>
                    </div>

                    <div className="flex justify-end items-center gap-4 mt-8">
                        <button
                            type="button"
                            onClick={closeModal}
                            className="px-5 py-2.5 rounded-lg border border-gray-400 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2.5 rounded-lg bg-primary text-white font-medium hover:bg-primary-dark transition"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default ManageCourtsPage;