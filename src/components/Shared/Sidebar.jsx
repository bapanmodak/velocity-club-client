import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FiGrid, FiUsers, FiLogOut, FiHome, FiUser, FiDollarSign, FiAward, FiTag, FiFileText, FiClipboard, FiCheckSquare } from 'react-icons/fi';
import logo from '../../assets/logo.png';
import useAuth from '../../hooks/useAuth';
import useRole from '../../hooks/useRole';
import { FaCalendarCheck, FaClipboardCheck } from 'react-icons/fa';
import { MdCampaign } from 'react-icons/md';

const Sidebar = () => {
    const { logOut } = useAuth();
    const { role, isLoading } = useRole();

    const navLinkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 ${isActive ? 'bg-primary text-white' : 'hover:bg-gray-700'
        }`;

    // Common links
    const commonLinks = (
        <>

            <li><NavLink to="/dashboard/announcement" className={navLinkClass}><MdCampaign />Announcement</NavLink></li>
        </>
    );

    // User & member common links
    const userAndMemberLinks = (
        <>
            <li><NavLink to="/dashboard/myProfile" className={navLinkClass}><FiUser /> My Profile</NavLink></li>
            <li><NavLink to="/dashboard/myBookings" className={navLinkClass}><FiClipboard /> Pending Bookings</NavLink></li>
        </>
    );

    // Shudhu Member pabe
    const memberLinks = (
        <>
            <li><NavLink to="/dashboard/approveBookings" className={navLinkClass}><FaClipboardCheck /> Approve Bookings</NavLink></li>
            <li><NavLink to="/dashboard/finalizedBookings" className={navLinkClass}><FaCalendarCheck /> Confirm Bookings</NavLink></li>
            <li><NavLink to="/dashboard/paymentHistory" className={navLinkClass}><FiDollarSign /> Payment History</NavLink></li>
        </>
    );

    // Shudhu Admin pabe
    const adminLinks = (
        <>
            <li><NavLink to="/dashboard/adminProfile" className={navLinkClass}><FiAward /> Admin Profile</NavLink></li>
            <li><NavLink to="/dashboard/manageBookings" className={navLinkClass}><FiCheckSquare /> Manage Bookings</NavLink></li>
            <li><NavLink to="/dashboard/manageUsers" className={navLinkClass}><FiUsers /> Manage Users</NavLink></li>
            <li><NavLink to="/dashboard/manageMembers" className={navLinkClass}><FiUsers /> Manage Members</NavLink></li>
            <li><NavLink to="/dashboard/manageCourts" className={navLinkClass}><FiGrid /> Manage Courts</NavLink></li>
            <li><NavLink to="/dashboard/manageConfirmBookings" className={navLinkClass}><FiGrid /> Manage Confirm Bookings</NavLink></li>
            <li><NavLink to="/dashboard/manageCoupons" className={navLinkClass}><FiTag /> Manage Coupons</NavLink></li>
        </>
    );

    return (
        <div className="flex flex-col h-full bg-gray-800 text-gray-300 fixed">
            {/* Logo */}
            <div className="p-4 border-b border-gray-700">
                <Link to="/" className="flex items-center gap-2">
                    <img src={logo} alt="Logo" className="h-8 w-auto" />
                    <span className="text-xl font-bold text-white font-display">Velocity Club</span>
                </Link>
            </div>

            {/* Navigation Links */}
            <nav className="flex-grow p-4 overflow-y-auto">
                <ul className="space-y-2">
                    {isLoading ? (
                        // Loading Skeleton
                        <div className="space-y-3 pt-2">
                            <div className="h-9 bg-gray-700 rounded animate-pulse"></div>
                            <div className="h-9 bg-gray-700 rounded animate-pulse"></div>
                            <div className="h-9 bg-gray-700 rounded animate-pulse"></div>
                        </div>
                    ) : (
                        // Role onujayi sothik link dekhano
                        <>
                            {role === 'user' && userAndMemberLinks}
                            {role === 'member' && <> {userAndMemberLinks} {memberLinks} </>}
                            {role === 'admin' && adminLinks}
                            {commonLinks}
                        </>
                    )}
                </ul>
            </nav>

            {/* Footer Links */}
            <div className="p-4 border-t border-gray-700">
                <ul className="space-y-2">
                    <li><NavLink to="/" className={navLinkClass}><FiHome /> Home</NavLink></li>
                    <li>
                        <button onClick={logOut} className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition-colors">
                            <FiLogOut /> Logout
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Sidebar;

