import React from 'react';
import { createBrowserRouter } from 'react-router';
import AuthLayout from '../layouts/AuthLayout';
import HomePage from '../pages/HomePage';
import MainLayout from '../Layouts/MainLayout';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage.jsx';
import CourtsPage from '../pages/CourtsPage/CourtsPage.jsx';
import DashboardLayout from '../layouts/DashboardLayout.jsx';
import PrivateRoute from '../routes/PrivateRoute.jsx';
import DashboardWelcome from '../pages/Dashboard/DashboardWelcome.jsx';
import PendingBookings from '../pages/Dashboard/MyBookings/MyBookings.jsx';
import UserProfile from '../pages/Dashboard/Common/UserProfile.jsx';
import ManageBookingsPage from '../pages/Dashboard/DashBoardHome/Admin/ManageBookingsPage.jsx';

export const router = createBrowserRouter(
    [
        {
            path: "/",
            element: <MainLayout />,
            children: [
                {
                    index: true,
                    element: <HomePage />
                },
                {
                    path: "courts",
                    element: <CourtsPage />
                },
                {
                    path: '/login',
                    element: <LoginPage />
                },
                {
                    path: '/register',
                    element: <RegisterPage />
                },
            ]
        },
        // ==================================
        // DASHBOARD ROUTES (Dashboard Layout)
        // ==================================
        {
            path: '/dashboard',
            element: (
                <PrivateRoute>
                    <DashboardLayout />
                </PrivateRoute>
            ),
            children: [
                {
                    index: true,
                    element: <DashboardWelcome />
                },
                {
                    path: "myProfile",
                    element: <UserProfile />
                },
                {
                    path: "myBookings",
                    element: <PendingBookings />
                },
                {
                    path: "pendingBookings",
                    element: <ManageBookingsPage />
                },
            ]
        }
    ]
)