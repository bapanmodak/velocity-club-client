import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi'; // FiX for Close icon
import Sidebar from '../components/Shared/Sidebar';

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="relative flex min-h-screen bg-background dark:bg-gray-900">

            {/* DESKTOP Sidebar */}
            <div className="hidden lg:block w-64 flex-shrink-0 bg-gray-800">
                <Sidebar />
            </div>

            {/* MOBILE Overlay */}
            {isSidebarOpen && (
                <div
                    onClick={() => setIsSidebarOpen(false)}
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                ></div>
            )}

            {/* MOBILE Sidebar Drawer */}
            <div
                className={`fixed top-0 left-0 h-full w-64 bg-gray-800 z-50 transform transition-transform duration-300 ease-in-out lg:hidden
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                {/* Close Button */}
                <div className="flex justify-end p-3">
                    <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="text-white hover:text-red-400 transition"
                    >
                        <FiX size={24} />
                    </button>
                </div>

                <Sidebar />
            </div>

            {/* MAIN CONTENT */}
            <main className="flex-1 p-6 md:p-10 overflow-y-auto">
                {/* Hamburger Button for Mobile */}
                <div className="lg:hidden mb-4">
                    <button onClick={() => setIsSidebarOpen(true)} className="btn btn-ghost">
                        <FiMenu size={24} className="text-text" />
                    </button>
                </div>

                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;
