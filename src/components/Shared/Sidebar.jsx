// import React from 'react';
// import { NavLink, Link } from 'react-router-dom';

// import { FiUsers, FiLogOut, FiHome, FiUser, FiDollarSign, FiAward, FiTag, FiFileText, FiClipboard } from 'react-icons/fi';
// import logo from '../../assets/logo.png';

// import { ClipboardCheck } from 'lucide-react';
// import useAuth from '../../hooks/useAuth';
// import useRole from '../../hooks/useRole';
// import { FaHistory } from 'react-icons/fa';


// const Sidebar = () => {
//     const { logOut } = useAuth();
//     const { role, roleLoading: isLoading } = useRole();

//     const navLinkClass = ({ isActive }) =>
//         `flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 ${isActive ? 'bg-primary text-white' : 'hover:bg-gray-700'
//         }`;

//     const commonLinks = (
//         <>
//             <li><NavLink to="/dashboard/myProfile" className={navLinkClass}><FiUser /> My Profile</NavLink></li>
//             <li><NavLink to="/dashboard/announcements" className={navLinkClass}><FiFileText /> Announcements</NavLink></li>
//         </>
//     );

//     const userLinks = (
//         <li><NavLink to="/dashboard/myBookings" className={navLinkClass}><FiClipboard /> Pending Bookings</NavLink></li>
//     );

//     const memberLinks = (
//         <>
//             <li><NavLink to="/dashboard/approveBookings" className={navLinkClass}><ClipboardCheck /> Approve Bookings</NavLink></li>
//             <li><NavLink to="/dashboard/finalizedBookings" className={navLinkClass}><ClipboardCheck /> Confirm Bookings</NavLink></li>
//             <li><NavLink to="/dashboard/paymentHistory" className={navLinkClass}><FaHistory />Payment History</NavLink></li>
//         </>

//     );

//     const adminLinks = (
//         <>
//             <li><NavLink to="/dashboard/admin-profile" className={navLinkClass}><FiAward /> Admin Profile</NavLink></li>
//             <li><NavLink to="/dashboard/manageUsers" className={navLinkClass}><FiUsers /> Manage Users</NavLink></li>
//             <li><NavLink to="/dashboard/manageBookings" className={navLinkClass}><FiUsers />  Bookings approval</NavLink></li>
//             <li><NavLink to="/dashboard/manageCourts" className={navLinkClass}><FiUsers /> Manage Courts</NavLink></li>
//             <li><NavLink to="/dashboard/manageMembers" className={navLinkClass}><FiUsers /> Manage Members</NavLink></li>

//         </>
//     );

//     if (isLoading) {
//         return (
//             <div className="p-4 text-center">
//                 <span className="loading loading-dots loading-lg"></span>
//             </div>
//         );
//     }

//     return (
//         <div className="flex flex-col h-full bg-gray-800 text-gray-300 fixed">
//             {/* Logo */}
//             <div className="p-4 border-b border-gray-700">
//                 <Link to="/" className="flex items-center gap-2">
//                     <img src={logo} alt="Logo" className="h-8 w-auto" />
//                     <span className="text-xl font-bold text-white font-display">Velocity Club</span>
//                 </Link>
//             </div>

//             {/* Navigation Links */}
//             <nav className="flex-grow p-4 ">
//                 <ul className="space-y-2">
//                     {isLoading ? (
//                         <div className="space-y-3">
//                             <div className="h-8 bg-gray-700 rounded animate-pulse"></div>
//                             <div className="h-8 bg-gray-700 rounded animate-pulse"></div>
//                             <div className="h-8 bg-gray-700 rounded animate-pulse"></div>
//                         </div>
//                     ) : (
//                         <>
//                             {commonLinks}
//                             {role === 'user' && userLinks}
//                             {role === 'member' && <> {userLinks} {memberLinks} </>}
//                             {role === 'admin' && adminLinks}
//                         </>
//                     )}
//                 </ul>
//             </nav>

//             {/* Footer Links */}
//             <div className="p-4 border-t border-gray-700">
//                 <ul className="space-y-2">
//                     <li><NavLink to="/" className={navLinkClass}><FiHome /> Home</NavLink></li>
//                     <li>
//                         <button onClick={logOut} className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition-colors">
//                             <FiLogOut /> Logout
//                         </button>
//                     </li>
//                 </ul>
//             </div>
//         </div>
//     );
// };

// export default Sidebar;


import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FiGrid, FiUsers, FiLogOut, FiHome, FiUser, FiDollarSign, FiAward, FiTag, FiFileText, FiClipboard, FiCheckSquare } from 'react-icons/fi';
import logo from '../../assets/logo.png'; // Apnar logo
import useAuth from '../../hooks/useAuth';
import useRole from '../../hooks/useRole';

const Sidebar = () => {
    const { logOut } = useAuth(); // <-- Sothik hook call
    const { role, isLoading } = useRole(); // <-- Sothik destructuring

    // Active link-er jonno common style
    const navLinkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 ${isActive ? 'bg-primary text-white' : 'hover:bg-gray-700'
        }`;

    // Shob role-er jonno common links
    const commonLinks = (
        <>

            <li><NavLink to="/dashboard/announcement" className={navLinkClass}><FiUser />Announcement</NavLink></li>
        </>
    );

    // User o Member dutoi ei link pabe
    const userAndMemberLinks = (
        <>
            <li><NavLink to="/dashboard/myBookings" className={navLinkClass}><FiClipboard /> My Bookings</NavLink></li>
            <li><NavLink to="/dashboard/myProfile" className={navLinkClass}><FiUser /> My Profile</NavLink></li>
        </>
    );

    // Shudhu Member pabe
    const memberLinks = (
        <li><NavLink to="/dashboard/paymentHistory" className={navLinkClass}><FiDollarSign /> Payment History</NavLink></li>
    );

    // Shudhu Admin pabe
    const adminLinks = (
        <>
            <li><NavLink to="/dashboard/adminProfile" className={navLinkClass}><FiAward /> Admin Profile</NavLink></li>
            <li><NavLink to="/dashboard/manageBookings" className={navLinkClass}><FiCheckSquare /> Manage Bookings</NavLink></li>
            <li><NavLink to="/dashboard/manageUsers" className={navLinkClass}><FiUsers /> Manage Users</NavLink></li>
            <li><NavLink to="/dashboard/manageCourts" className={navLinkClass}><FiGrid /> Manage Courts</NavLink></li>
            <li><NavLink to="/dashboard/manageCoupons" className={navLinkClass}><FiTag /> Manage Coupons</NavLink></li>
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
                            {commonLinks}
                            {role === 'user' && userAndMemberLinks}
                            {role === 'member' && <> {userAndMemberLinks} {memberLinks} </>}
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

