import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiUser, FiClipboard, FiGrid, FiAward, FiArrowRight } from 'react-icons/fi';
import useAuth from '../../hooks/useAuth';
import useRole from '../../hooks/useRole';

// Reusable Quick Action Card component
const ActionCard = ({ to, icon, title, description, color }) => (
    <motion.div
        whileHover={{ y: -5, boxShadow: "0px 10px 20px rgba(0,0,0,0.1)" }}
        className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-lg border border-white/20 dark:border-gray-700/30 rounded-xl p-6 flex flex-col"
    >
        <div className={`text-4xl mb-4 ${color}`}>
            {icon}
        </div>
        <h3 className="font-bold text-lg text-text mb-2">{title}</h3>
        <p className="text-text/70 flex-grow mb-4">{description}</p>
        <Link to={to} className="font-semibold text-primary mt-auto inline-flex items-center gap-2 group">
            Go to Page <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
    </motion.div>
);

const DashboardWelcome = () => {
    const { user, loading: authLoading } = useAuth();
    const { role, isRoleLoading } = useRole();

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    if (authLoading || isRoleLoading) {
        return <div className="text-center mt-10"><span className="loading loading-spinner loading-lg"></span></div>;
    }

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header Section */}
            <motion.div variants={itemVariants} className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-display text-text">
                    Welcome back, <span className="text-primary">{user?.displayName}!</span>
                </h1>
                <p className="mt-2 text-lg text-text/80">
                    You are logged in as a/an <span className="font-bold uppercase text-primary">{role}</span>.
                </p>
            </motion.div>

            {/* Quick Actions Grid */}
            <motion.div variants={itemVariants} className="mb-6">
                <h2 className="text-2xl font-semibold font-display text-text">Quick Actions</h2>
            </motion.div>

            <motion.div
                variants={containerVariants}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {/* Common Card for all users */}
                <ActionCard
                    to="/dashboard/MyProfile"
                    icon={<FiUser />}
                    title="My Profile"
                    description="View and manage your personal information."
                    color="text-blue-500"
                />

                {/* Cards for User and Member */}
                {(role === 'user' || role === 'member') && (
                    <ActionCard
                        to="/dashboard/myBookings"
                        icon={<FiClipboard />}
                        title="My Bookings"
                        description="Check the status of your pending and approved bookings."
                        color="text-purple-500"
                    />
                )}

                {/* Cards for Admin */}
                {role === 'admin' && (
                    <>
                        <ActionCard
                            to="/dashboard/manageBookings"
                            icon={<FiGrid />}
                            title="Manage Bookings"
                            description="Approve or reject new booking requests from users."
                            color="text-green-500"
                        />
                        <ActionCard
                            to="/dashboard/manageUsers"
                            icon={<FiAward />}
                            title="Manage Users"
                            description="View all users and manage their roles and status."
                            color="text-orange-500"
                        />
                    </>
                )}
            </motion.div>
        </motion.div>
    );
};

export default DashboardWelcome;
