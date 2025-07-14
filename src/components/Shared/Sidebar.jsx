import React from 'react';
import { NavLink, Link } from 'react-router-dom';

import useRole from '../../hooks/useRole'; // Amader toiri kora role hook
import { FiGrid, FiUsers, FiLogOut, FiHome, FiUser, FiDollarSign, FiAward, FiTag, FiFileText, FiClipboard } from 'react-icons/fi';
import logo from '../../assets/logo.png';

import { ClipboardCheck } from 'lucide-react';
import UseAuth from '../../hooks/UseAuth';


const Sidebar = () => {
    // 1. useAuth hook sothikbhabe call kora
    const { logOut } = UseAuth();
    const [role, isLoading] = useRole();

    // Active link-er jonno common style
    const navLinkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 ${isActive ? 'bg-primary text-white' : 'hover:bg-gray-700'
        }`;

    // 2. Shob role-er jonno link-guloke alada alada bhabe shajano
    const commonLinks = (
        <>
            <li><NavLink to="/dashboard/myProfile" className={navLinkClass}><FiUser /> My Profile</NavLink></li>
            <li><NavLink to="/dashboard/announcements" className={navLinkClass}><FiFileText /> Announcements</NavLink></li>
        </>
    );

    const userLinks = (
        <li><NavLink to="/dashboard/myBookings" className={navLinkClass}><FiClipboard /> Pending Bookings</NavLink></li>
    );

    const memberLinks = (
        <>
            <li><NavLink to="/dashboard/payment-history" className={navLinkClass}><FiDollarSign /> Payment History</NavLink></li>
            <li><NavLink to="/dashboard/approveBookings" className={navLinkClass}><ClipboardCheck /> Approve Bookings</NavLink></li>
        </>

    );

    const adminLinks = (
        <>
            <li><NavLink to="/dashboard/admin-profile" className={navLinkClass}><FiAward /> Admin Profile</NavLink></li>
            <li><NavLink to="/dashboard/manageUsers" className={navLinkClass}><FiUsers /> Manage Users</NavLink></li>
            <li><NavLink to="/dashboard/manageBookings" className={navLinkClass}><FiUsers />  Bookings approval</NavLink></li>
            <li><NavLink to="/dashboard/manageCourts" className={navLinkClass}><FiUsers /> Manage Courts</NavLink></li>
            <li><NavLink to="/dashboard/manageMembers" className={navLinkClass}><FiUsers /> Manage Members</NavLink></li>
            {/* Apni ekhane baki admin link-gulo jog korben */}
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
            <nav className="flex-grow p-4 ">
                <ul className="space-y-2">
                    {/* 3. isLoading state bebohar kore loading dekhano */}
                    {isLoading ? (
                        // Loading Skeleton
                        <div className="space-y-3">
                            <div className="h-8 bg-gray-700 rounded animate-pulse"></div>
                            <div className="h-8 bg-gray-700 rounded animate-pulse"></div>
                            <div className="h-8 bg-gray-700 rounded animate-pulse"></div>
                        </div>
                    ) : (
                        // 4. Role onujayi sothik link dekhano
                        <>
                            {commonLinks}
                            {role === 'user' && userLinks}
                            {/* Member user-er link o pabe, tai dutoi dekhano */}
                            {role === 'member' && <> {userLinks} {memberLinks} </>}
                            {role === 'admin' && adminLinks}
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