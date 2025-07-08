import React from 'react';
import Navbar from '../components/NavBar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer/Footer';

const MainLayout = () => {

    return (
        <div>

            <Navbar />

            <div className="min-h-screen">
                <Outlet />
            </div>

            <Footer />

        </div>
    );
};

export default MainLayout;