import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import Swal from 'sweetalert2';
import Modal from 'react-modal';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import UseAxiosSecure from '../../../../../hooks/UseAxiosSecure';
import Button from '../../../../../components/Shared/Button';


// Modal-er jonno custom style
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
        backgroundColor: 'rgba(0, 0, 0, 0.75)'
    }
};

const ManageCourtsPage = () => {
    const axiosSecure = UseAxiosSecure();
    const queryClient = useQueryClient();

    // Modal ebong form-er jonno state
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedCourt, setSelectedCourt] = useState(null);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    // Data Fetching: Shob court-er data ana
    const { data: courts = [], isLoading } = useQuery({
        queryKey: ['all-courts'],
        queryFn: async () => {
            const res = await axiosSecure.get('/courts');
            return res.data;
        }
    });

    // Mutation: Notun court add kora
    const addMutation = useMutation({
        mutationFn: async (newCourt) => axiosSecure.post('/courts', newCourt),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['all-courts'] });
            Swal.fire('Added!', 'New court has been added.', 'success');
            closeModal();
        }
    });

    // Mutation: Court update kora
    const updateMutation = useMutation({
        mutationFn: async (updatedCourt) => axiosSecure.patch(`/courts/${selectedCourt._id}`, updatedCourt),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['all-courts'] });
            Swal.fire('Updated!', 'Court data has been updated.', 'success');
            closeModal();
        }
    });


    const deleteMutation = useMutation({
        mutationFn: async (courtId) => axiosSecure.delete(`/courts/${courtId}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['all-courts'] });
            Swal.fire('Deleted!', 'The court has been deleted.', 'success');
        }
    });

    // Modal open/close functions
    const openModal = (court = null) => {
        setSelectedCourt(court);
        if (court) {

            reset({ ...court, availableSlots: court.availableSlots.join(', ') });
        } else {
            reset({ name: '', type: '', image: '', pricePerSession: '', availableSlots: '' });
        }
        setModalIsOpen(true);
    };
    const closeModal = () => setModalIsOpen(false);


    const onSubmit = (data) => {

        const formattedData = {
            ...data,
            pricePerSession: parseFloat(data.pricePerSession),
            availableSlots: data.availableSlots.split(',').map(s => s.trim())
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

    if (isLoading) return <p className="text-center mt-10">Loading...</p>;

    return (
        <div>
            {/* Page Header */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold font-display text-text">Manage Courts</h1>
                <Button onClick={() => openModal()} className="flex items-center gap-2">
                    <FiPlus /> Add New Court
                </Button>
            </div>

            {/* Courts Grid */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                initial="hidden" animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
            >
                {courts.map(court => (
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

            {/* Add/Edit Modal */}
            <Modal isOpen={modalIsOpen} onRequestClose={closeModal} style={customModalStyles} contentLabel="Court Form Modal">
                <form onSubmit={handleSubmit(onSubmit)} className="bg-background dark:bg-gray-800 p-8 rounded-lg w-full max-w-lg">
                    <h2 className="text-2xl font-bold mb-6 text-text">{selectedCourt ? 'Edit Court' : 'Add New Court'}</h2>
                    <div className="space-y-4">
                        <input {...register("name", { required: true })} placeholder="Court Name" className="input input-bordered w-full" />
                        <input {...register("type", { required: true })} placeholder="Court Type (e.g., Tennis)" className="input input-bordered w-full" />
                        <input {...register("image", { required: true })} placeholder="Image URL" className="input input-bordered w-full" />
                        <input {...register("pricePerSession", { required: true })} type="number" placeholder="Price Per Session" className="input input-bordered w-full" />
                        <textarea {...register("availableSlots", { required: true })} placeholder="Available Slots (comma separated, e.g., 9-10 AM, 10-11 AM)" className="textarea textarea-bordered w-full"></textarea>
                    </div>
                    <div className="flex justify-end gap-4 mt-6">
                        <Button type="button" onClick={closeModal} variant="ghost" className="text-text">Cancel</Button>
                        <Button type="submit">Save</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default ManageCourtsPage;