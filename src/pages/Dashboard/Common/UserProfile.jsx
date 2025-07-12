import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { FiMail, FiAward, FiCalendar } from 'react-icons/fi';
import UseAuth from '../../../hooks/UseAuth';
import UseAxiosSecure from '../../../hooks/UseAxiosSecure';

const UserProfile = () => {
    const { user, loading: authLoading } = UseAuth();
    const axiosSecure = UseAxiosSecure();


    const { data: dbUser, isLoading: isDbUserLoading } = useQuery({
        queryKey: ['userProfile', user?.email],
        enabled: !authLoading && !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/users/profile/${user.email}`);
            return res.data;
        }
    }); console.log(dbUser);

    // Loading State
    if (authLoading || isDbUserLoading) {
        return <div className="text-center mt-10"><span className="loading loading-spinner loading-lg"></span></div>;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="max-w-2xl mx-auto bg-background dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
                {/* Profile Header Banner */}
                <div className="bg-primary h-24"></div>

                {/* Profile Avatar & Name */}
                <div className="px-6 -mt-16">
                    <div className="flex justify-center">
                        <img
                            src={user?.photoURL || 'https://i.ibb.co/2n0vTkm/default-user.png'}
                            alt="User Profile"
                            className="w-28 h-28 rounded-full border-4 border-background dark:border-gray-800 shadow-lg"
                        />
                    </div>
                    <div className="text-center mt-4 pb-6 border-b border-gray-200 dark:border-gray-700">
                        <h2 className="text-3xl font-bold font-display text-text">{dbUser?.name || user?.displayName}</h2>
                        <p className="text-text/70">{dbUser?.email}</p>

                        {/* Role Badge */}
                        <div className="mt-4">
                            <span className="inline-block bg-primary/20 text-primary font-semibold px-4 py-1 rounded-full text-sm uppercase">
                                {dbUser?.role}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Profile Details */}
                <div className="p-6 space-y-4">
                    <h3 className="font-bold text-lg text-text">User Information</h3>
                    <div className="text-text/90 space-y-3">
                        <div className="flex items-center gap-3">
                            <FiMail className="text-primary" />
                            <span>Email: {user?.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <FiAward className="text-primary" />
                            <span>Role: <span className="font-semibold capitalize">{dbUser?.role}</span></span>
                        </div>
                        <div className="flex items-center gap-3">
                            <FiCalendar className="text-primary" />
                            <span>Member Since: {new Date(dbUser?.created_at).toLocaleDateString('en-GB')}</span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default UserProfile;

