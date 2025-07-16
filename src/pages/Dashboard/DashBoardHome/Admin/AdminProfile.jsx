import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAuth from '../../../../hooks/useAuth';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';


const AdminProfile = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    // Total Users & Members
    const { data: stats = {}, isLoading } = useQuery({
        queryKey: ['admin-stats'],
        queryFn: async () => {
            const res = await axiosSecure.get('/admin/stats');
            return res.data; // { totalUsers: 100, totalMembers: 60, totalCourts: 15 }
        }
    });

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-900 shadow-lg rounded-xl mt-10 space-y-6">
            <h2 className="text-3xl font-bold text-center text-text">My Profile (Admin)</h2>

            <div className="flex flex-col md:flex-row items-center gap-6">
                <img
                    src={user?.photoURL}
                    alt="Admin"
                    className="w-32 h-32 rounded-full border-4 border-primary shadow-md"
                />
                <div>
                    <h3 className="text-2xl font-semibold">{user?.displayName || 'Unknown Admin'}</h3>
                    <p className="text-gray-500">{user?.email}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="bg-blue-100 text-blue-800 py-6 rounded-lg shadow">
                    <h4 className="text-2xl font-bold">{stats.totalCourts}</h4>
                    <p className="font-medium">Total Courts</p>
                </div>
                <div className="bg-green-100 text-green-800 py-6 rounded-lg shadow">
                    <h4 className="text-2xl font-bold">{stats.totalUsers}</h4>
                    <p className="font-medium">Total Users</p>
                </div>
                <div className="bg-purple-100 text-purple-800 py-6 rounded-lg shadow">
                    <h4 className="text-2xl font-bold">{stats.totalMembers}</h4>
                    <p className="font-medium">Total Members</p>
                </div>
            </div>
        </div>
    );
};

export default AdminProfile;
