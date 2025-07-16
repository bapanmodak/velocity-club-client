// import React from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { motion } from 'framer-motion';
// import { FiMail, FiAward, FiCalendar } from 'react-icons/fi';

// import UseAxiosSecure from '../../../hooks/UseAxiosSecure';
// import UseAuth from '../../../hooks/UseAuth';


// const UserProfile = () => {
//     const { user, loading: authLoading } = UseAuth();
//     const axiosSecure = UseAxiosSecure();


//     const { data: dbUser = [], isLoading: isDbUserLoading } = useQuery({
//         queryKey: ['userProfile', user?.email],
//         enabled: !authLoading && !!user?.email,
//         queryFn: async () => {
//             const res = await axiosSecure.get(`/users/profile/${user.email}`);
//             return res.data;
//         }
//     }); console.log(dbUser);

//     // Loading State
//     if (authLoading || isDbUserLoading) {
//         return <div className="text-center mt-10"><span className="loading loading-spinner loading-lg"></span></div>;
//     }

//     return (
//         <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//         >
//             <div className="max-w-2xl mx-auto bg-background dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
//                 {/* Profile Header Banner */}
//                 <div className="bg-primary h-24"></div>

//                 {/* Profile Avatar & Name */}
//                 <div className="px-6 -mt-16">
//                     <div className="flex justify-center">
//                         <img
//                             src={user?.photoURL || 'https://i.ibb.co/2n0vTkm/default-user.png'}
//                             alt="User Profile"
//                             className="w-28 h-28 rounded-full border-4 border-background dark:border-gray-800 shadow-lg"
//                         />
//                     </div>
//                     <div className="text-center mt-4 pb-6 border-b border-gray-200 dark:border-gray-700">
//                         <h2 className="text-3xl font-bold font-display text-text">{dbUser?.name || user?.displayName}</h2>
//                         <p className="text-text/70">{dbUser?.email}</p>

//                         {/* Role Badge */}
//                         <div className="mt-4">
//                             <span className="inline-block bg-primary/20 text-primary font-semibold px-4 py-1 rounded-full text-sm uppercase">
//                                 {dbUser?.role}
//                             </span>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Profile Details */}
//                 <div className="p-6 space-y-4">
//                     <h3 className="font-bold text-lg text-text">User Information</h3>
//                     <div className="text-text/90 space-y-3">
//                         <div className="flex items-center gap-3">
//                             <FiMail className="text-primary" />
//                             <span>Email: {user?.email}</span>
//                         </div>
//                         <div className="flex items-center gap-3">
//                             <FiAward className="text-primary" />
//                             <span>Role: <span className="font-semibold capitalize">{dbUser?.role}</span></span>
//                         </div>
//                         <div className="flex items-center gap-3">
//                             <FiCalendar className="text-primary" />
//                             <span>Member Since: {new Date(dbUser?.created_at).toLocaleDateString('en-GB')}</span>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </motion.div>
//     );
// };

// export default UserProfile;


// import React from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { motion } from 'framer-motion';
// import { FiMail, FiAward, FiCalendar, FiUser, FiStar } from 'react-icons/fi';
// import UseAuth from '../../../hooks/UseAuth';
// import UseAxiosSecure from '../../../hooks/UseAxiosSecure';

// const UserProfile = () => {
//     const { user, loading: authLoading } = UseAuth();
//     const axiosSecure = UseAxiosSecure();

//     const { data: dbUser, isLoading: isDbUserLoading } = useQuery({
//         queryKey: ['userProfile', user?.email],
//         enabled: !authLoading && !!user?.email,
//         queryFn: async () => {
//             const res = await axiosSecure.get(`/users/profile/${user.email}`);
//             return res.data;
//         }
//     });

//     // Loading State with modern spinner
//     if (authLoading || isDbUserLoading) {
//         return (
//             <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-slate-800">
//                 <motion.div
//                     animate={{ rotate: 360 }}
//                     transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
//                     className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
//                 />
//             </div>
//         );
//     }

//     const containerVariants = {
//         hidden: { opacity: 0, y: 30 },
//         visible: {
//             opacity: 1,
//             y: 0,
//             transition: {
//                 duration: 0.6,
//                 staggerChildren: 0.1
//             }
//         }
//     };

//     const itemVariants = {
//         hidden: { opacity: 0, x: -20 },
//         visible: { opacity: 1, x: 0 }
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 py-8 px-4">
//             <motion.div
//                 variants={containerVariants}
//                 initial="hidden"
//                 animate="visible"
//                 className="max-w-4xl mx-auto"
//             >
//                 {/* Main Profile Card */}
//                 <motion.div
//                     variants={itemVariants}
//                     className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/30 overflow-hidden"
//                 >
//                     {/* Animated Background Pattern */}
//                     <div className="absolute inset-0 opacity-5 dark:opacity-10">
//                         <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
//                         <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-pink-400 to-orange-600 rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
//                     </div>

//                     {/* Header Section */}
//                     <div className="relative">
//                         {/* Cover Background */}
//                         <div className="h-40 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 relative overflow-hidden">
//                             <div className="absolute inset-0 bg-black/20"></div>
//                             <motion.div
//                                 animate={{
//                                     x: [0, 100, 0],
//                                     y: [0, 50, 0]
//                                 }}
//                                 transition={{
//                                     duration: 20,
//                                     repeat: Infinity,
//                                     ease: "linear"
//                                 }}
//                                 className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-xl"
//                             />
//                             <motion.div
//                                 animate={{
//                                     x: [0, -80, 0],
//                                     y: [0, 30, 0]
//                                 }}
//                                 transition={{
//                                     duration: 15,
//                                     repeat: Infinity,
//                                     ease: "linear"
//                                 }}
//                                 className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl"
//                             />
//                         </div>

//                         {/* Profile Avatar */}
//                         <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
//                             <motion.div
//                                 whileHover={{ scale: 1.05 }}
//                                 transition={{ type: "spring", stiffness: 300 }}
//                                 className="relative"
//                             >
//                                 <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1 shadow-2xl">
//                                     <img
//                                         src={user?.photoURL || 'https://i.ibb.co/2n0vTkm/default-user.png'}
//                                         alt="User Profile"
//                                         className="w-full h-full rounded-full object-cover border-4 border-white dark:border-gray-800"
//                                     />
//                                 </div>
//                                 <motion.div
//                                     animate={{ rotate: 360 }}
//                                     transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
//                                     className="absolute -inset-2 rounded-full border-2 border-dashed border-blue-400/50"
//                                 />
//                             </motion.div>
//                         </div>
//                     </div>

//                     {/* Profile Content */}
//                     <div className="pt-20 px-8 pb-8">
//                         {/* Name and Role */}
//                         <motion.div
//                             variants={itemVariants}
//                             className="text-center mb-8"
//                         >
//                             <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-2">
//                                 {dbUser?.name || user?.displayName}
//                             </h1>
//                             <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">{dbUser?.email}</p>

//                             {/* Role Badge */}
//                             <motion.div
//                                 whileHover={{ scale: 1.05 }}
//                                 className="inline-block"
//                             >
//                                 <span className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold px-6 py-3 rounded-full text-sm uppercase tracking-wide shadow-lg">
//                                     <FiStar className="w-4 h-4" />
//                                     {dbUser?.role}
//                                 </span>
//                             </motion.div>
//                         </motion.div>

//                         {/* Stats Grid */}
//                         <motion.div
//                             variants={itemVariants}
//                             className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
//                         >
//                             <motion.div
//                                 whileHover={{ y: -5 }}
//                                 className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-2xl border border-blue-200/50 dark:border-blue-700/30"
//                             >
//                                 <div className="flex items-center justify-between">
//                                     <div>
//                                         <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
//                                         <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">Active</p>
//                                     </div>
//                                     <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
//                                         <FiUser className="w-6 h-6 text-blue-500" />
//                                     </div>
//                                 </div>
//                             </motion.div>

//                             <motion.div
//                                 whileHover={{ y: -5 }}
//                                 className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 rounded-2xl border border-purple-200/50 dark:border-purple-700/30"
//                             >
//                                 <div className="flex items-center justify-between">
//                                     <div>
//                                         <p className="text-sm text-gray-600 dark:text-gray-400">Role</p>
//                                         <p className="text-2xl font-bold text-purple-600 dark:text-purple-400 capitalize">{dbUser?.role}</p>
//                                     </div>
//                                     <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
//                                         <FiAward className="w-6 h-6 text-purple-500" />
//                                     </div>
//                                 </div>
//                             </motion.div>

//                             <motion.div
//                                 whileHover={{ y: -5 }}
//                                 className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-6 rounded-2xl border border-green-200/50 dark:border-green-700/30"
//                             >
//                                 <div className="flex items-center justify-between">
//                                     <div>
//                                         <p className="text-sm text-gray-600 dark:text-gray-400">Member Since</p>
//                                         <p className="text-lg font-bold text-green-600 dark:text-green-400">
//                                             {new Date(dbUser?.created_at).toLocaleDateString('en-GB', {
//                                                 year: 'numeric',
//                                                 month: 'short'
//                                             })}
//                                         </p>
//                                     </div>
//                                     <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
//                                         <FiCalendar className="w-6 h-6 text-green-500" />
//                                     </div>
//                                 </div>
//                             </motion.div>
//                         </motion.div>

//                         {/* Detailed Information */}
//                         <motion.div
//                             variants={itemVariants}
//                             className="bg-gray-50/80 dark:bg-gray-800/50 rounded-2xl p-8 backdrop-blur-sm border border-gray-200/30 dark:border-gray-700/30"
//                         >
//                             <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
//                                 <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
//                                 User Information
//                             </h3>

//                             <div className="space-y-4">
//                                 <motion.div
//                                     whileHover={{ x: 5 }}
//                                     className="flex items-center gap-4 p-4 bg-white/60 dark:bg-gray-700/30 rounded-xl border border-gray-200/50 dark:border-gray-600/30"
//                                 >
//                                     <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
//                                         <FiMail className="w-5 h-5 text-blue-500" />
//                                     </div>
//                                     <div>
//                                         <p className="text-sm text-gray-600 dark:text-gray-400">Email Address</p>
//                                         <p className="font-medium text-gray-900 dark:text-white">{user?.email}</p>
//                                     </div>
//                                 </motion.div>

//                                 <motion.div
//                                     whileHover={{ x: 5 }}
//                                     className="flex items-center gap-4 p-4 bg-white/60 dark:bg-gray-700/30 rounded-xl border border-gray-200/50 dark:border-gray-600/30"
//                                 >
//                                     <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
//                                         <FiAward className="w-5 h-5 text-purple-500" />
//                                     </div>
//                                     <div>
//                                         <p className="text-sm text-gray-600 dark:text-gray-400">Account Role</p>
//                                         <p className="font-medium text-gray-900 dark:text-white capitalize">{dbUser?.role}</p>
//                                     </div>
//                                 </motion.div>

//                                 <motion.div
//                                     whileHover={{ x: 5 }}
//                                     className="flex items-center gap-4 p-4 bg-white/60 dark:bg-gray-700/30 rounded-xl border border-gray-200/50 dark:border-gray-600/30"
//                                 >
//                                     <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
//                                         <FiCalendar className="w-5 h-5 text-green-500" />
//                                     </div>
//                                     <div>
//                                         <p className="text-sm text-gray-600 dark:text-gray-400">Member Since</p>
//                                         <p className="font-medium text-gray-900 dark:text-white">
//                                             {new Date(dbUser?.created_at).toLocaleDateString('en-GB', {
//                                                 year: 'numeric',
//                                                 month: 'long',
//                                                 day: 'numeric'
//                                             })}
//                                         </p>
//                                     </div>
//                                 </motion.div>
//                             </div>
//                         </motion.div>
//                     </div>
//                 </motion.div>
//             </motion.div>
//         </div>
//     );
// };

// export default UserProfile;


import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { FiMail, FiAward, FiCalendar } from 'react-icons/fi';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';


const UserProfile = () => {
    // FIX: Called hooks with lowercase 'u'
    const { user, loading: authLoading } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { data: dbUser, isLoading: isDbUserLoading } = useQuery({
        queryKey: ['userProfile', user?.email],
        enabled: !authLoading && !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/users/profile/${user.email}`);
            return res.data;
        }
    });

    if (authLoading || isDbUserLoading) {
        return <div className="text-center mt-20"><span className="loading loading-spinner loading-lg"></span></div>;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="max-w-2xl mx-auto bg-background dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-primary h-24"></div>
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
                        <div className="mt-4">
                            <span className="inline-block bg-primary/20 text-primary font-semibold px-4 py-1 rounded-full text-sm uppercase">
                                {dbUser?.role}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="p-6 space-y-4">
                    <h3 className="font-bold text-lg text-text">User Information</h3>
                    <div className="text-text/90 space-y-3">
                        <div className="flex items-center gap-3"><FiMail className="text-primary" /><span>Email: {user?.email}</span></div>
                        <div className="flex items-center gap-3"><FiAward className="text-primary" /><span>Role: <span className="font-semibold capitalize">{dbUser?.role}</span></span></div>
                        <div className="flex items-center gap-3"><FiCalendar className="text-primary" /><span>Member Since: {new Date(dbUser?.createdAt).toLocaleDateString('en-GB')}</span></div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default UserProfile;