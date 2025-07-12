import React from 'react';
import { NavLink, Link } from 'react-router-dom';
// import useRole from '../../hooks/useRole'; // Amader toiri kora role hook
import { FiGrid, FiUsers, FiClipboard, FiLogOut, FiHome, FiUser, FiDollarSign, FiAward, FiTag, FiFileText } from 'react-icons/fi';
import logo from '../../assets/logo.png'; // Apnar logo
import axiosInstance from '../../hooks/UseAuth';

const Sidebar = () => {
    const { user, logOut } = axiosInstance();
    // const [role, isLoading] = useRole();

    const commonLinks = (
        <>
            <li><NavLink to="/dashboard/profile" className={({ isActive }) => isActive ? 'bg-primary text-white' : ''}><FiUser /> My Profile</NavLink></li>
            <li><NavLink to="/dashboard/announcements" className={({ isActive }) => isActive ? 'bg-primary text-white' : ''}><FiFileText /> Announcements</NavLink></li>
        </>
    );

    const userLinks = (
        <>
            {/* <li><NavLink to="/dashboard/my-bookings" className={({ isActive }) => isActive ? 'bg-primary text-white' : ''}><FiClipboard /> My Bookings</NavLink></li> */}
            <li><NavLink to="myBookings">My Pending Bookings</NavLink></li>
            <li><NavLink to="pendingBookings">Pending Bookings</NavLink></li>
            <li><NavLink>Successful Bookings</NavLink></li>

        </>
    );

    const memberLinks = (
        <>
            <li><NavLink to="/dashboard/payment-history" className={({ isActive }) => isActive ? 'bg-primary text-white' : ''}><FiDollarSign /> Payment History</NavLink></li>
        </>
    );

    const adminLinks = (
        <>
            {/* <li><NavLink to="/dashboard/admin-profile" className={({ isActive }) => isActive ? 'bg-primary text-white' : ''}><FiAward /> Admin Profile</NavLink></li>
            <li><NavLink to="/dashboard/manage-users" className={({ isActive }) => isActive ? 'bg-primary text-white' : ''}><FiUsers /> Manage Users</NavLink></li> */}
            {/* ... onnanno admin links */}

        </>
    );

    return (
        <div className="flex flex-col h-full bg-gray-800 text-gray-300">
            {/* Logo */}
            <div className="p-4 border-b border-gray-700">
                <Link to="/" className="flex items-center gap-2">
                    <img src={logo} alt="Logo" className="h-8 w-auto" />
                    <span className="text-xl font-bold text-white font-display">Velocity Club</span>
                </Link>
            </div>

            {/* Navigation Links */}
            <nav className="flex-grow p-4">
                <ul>
                    {userLinks}
                </ul>
                {/* <ul className="menu space-y-2">
                    Role onujayi conditional links
                    {isLoading ? <span className="loading loading-dots loading-md"></span> : (
                        <>
                            {commonLinks}
                            {role === 'user' && userLinks}
                            {role === 'member' && <> {userLinks} {memberLinks} </>}
                            {role === 'admin' && adminLinks}
                        </>
                    )}
                </ul> */}
            </nav>

            {/* Footer Links */}
            <div className="p-4 border-t border-gray-700">
                <ul className="menu space-y-2">
                    <li><NavLink to="/" className={({ isActive }) => isActive ? 'bg-primary text-white' : ''}><FiHome /> Home</NavLink></li>
                    <li><button onClick={logOut}><FiLogOut /> Logout</button></li>
                </ul>
            </div>
        </div>
    );
};

export default Sidebar;