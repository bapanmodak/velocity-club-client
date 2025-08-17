import React, { useEffect, useState } from 'react';
import logo from '../../assets/logo.png';
import { IoMdClose, IoMdMenu } from 'react-icons/io';
import { Link, NavLink, useNavigate } from 'react-router';
import Button from '../Shared/Button';
import axiosInstance from '../../hooks/useAuth';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import Modal from 'react-modal';
import "./navBar.css"




const NavBar = () => {

    const [isOpen, setIsOpen] = useState(false);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const { user, logOut, setUser } = axiosInstance();
    const navigate = useNavigate();
    useEffect(() => {
        if (user) {
            setIsProfileModalOpen(false);
        }
    }, [user]);
    const links = <>
        <li>
            <NavLink
                to="/"
                className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                }
            >
                Home
            </NavLink>
        </li>
        <li>
            <NavLink
                to="/courts"
                className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                }
            >
                Courts
            </NavLink>
        </li>
        <li>
            <NavLink
                to="/about"
                className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                }
            >
                About
            </NavLink>
        </li>
        <li>
            <NavLink
                to="/contactUs"
                className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                }
            >
                Contact
            </NavLink>
        </li>
        <li>
            <NavLink
                to="/blog"
                className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                }
            >
                Blog
            </NavLink>
        </li>
    </>;



    // Sign Out user
    const handleSignOut = () => {
        logOut()
            .then(() => {
                setUser(null);
                toast("LogOut successful");
                navigate("/");
            })
            .catch(error => {
                toast(error)
            })
    }


    return (
        <div className='sticky top-0 z-50 overflow-hidden bg-gray-400'>
            <div className="flex justify-between items-center  mx-auto px-4 py-4 lg:px-12">
                <div className="">
                    {/* Logo */}
                    <div className="hidden md:flex gap-1 items-center">
                        <img src={logo}
                            alt=""
                            className='h-10 w-auto rounded-lg' />
                        <h1 className="text-2xl uppercase text-primary">Velocity Club</h1>
                    </div>
                    {/* Responsive menu bar */}
                    <div className="">
                        <div onClick={() => setIsOpen(!isOpen)} className="md:hidden text-black relative z-50">
                            {isOpen ? <IoMdClose size={28} /> : <IoMdMenu size={28} />}

                            {/* Overlay menu */}
                            <div
                                className={`fixed top-16 left-0 w-full bg-gray-300 z-40 overflow-hidden transition-all duration-500 ease-in-out 
                                ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}
                            >
                                <ul className="space-y-4 text-xl font-semibold *:hover:bg-gray-400 *:pl-6 *:rounded *:mx-2 *:py-2 py-4">
                                    {links}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* NavBar */}
                <nav className="text-primary font-semibold">
                    <ul className="hidden md:flex gap-8 uppercase">
                        {links}
                    </ul>

                </nav>

                {
                    user ? <div className="relative">
                        {/* Profile Image */}
                        <img
                            src={user?.photoURL}
                            onClick={() => setIsProfileModalOpen(!isProfileModalOpen)}
                            alt="User"
                            className="w-9 h-9 rounded-full cursor-pointer ring-2 ring-primary hover:ring-4 transition duration-200"
                        />

                        {/* Animated Dropdown */}
                        <AnimatePresence>
                            {isProfileModalOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                    className="absolute right-0 mt-3 w-72 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 rounded-2xl shadow-2xl z-50 p-5 border border-white/10"
                                >
                                    {/* User Info */}
                                    <div className="text-center space-y-2">
                                        <img
                                            src={user?.photoURL}
                                            alt="Profile"
                                            className="w-16 h-16 rounded-full mx-auto border-2 border-primary shadow-md"
                                        />
                                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{user?.displayName}</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
                                        <Button className="w-full mt-2">View Profile</Button>
                                    </div>

                                    {/* Actions */}
                                    <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-4 space-y-2">
                                        <Link to="/dashboard" className="block w-full">
                                            <button className="w-full text-left px-4 py-2 rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-primary/10 dark:hover:bg-primary/20 text-gray-700 dark:text-gray-300 font-medium transition">
                                                Dashboard
                                            </button>
                                        </Link>

                                        <Button
                                            onClick={handleSignOut}
                                            className="w-full bg-red-500 hover:bg-red-600 text-white"
                                        >
                                            Sign Out
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div> :

                        <div className="space-x-6">
                            <Link to="/login">
                                <Button>Login</Button>
                            </Link>
                            <Link to="/register" className=''>
                                <Button>Register</Button>
                            </Link>
                        </div>

                }




            </div>
        </div>
    );
};

export default NavBar;



