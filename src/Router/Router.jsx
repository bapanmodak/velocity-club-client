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
import AdminRoute from '../routes/AdminRoute.jsx';
import ManageMembers from '../pages/Dashboard/DashBoardHome/Admin/ManageMembers.jsx';
import ManageUsersPage from '../pages/Dashboard/DashBoardHome/Admin/ManageUsersPage.jsx';
import ApprovedBookings from '../pages/Dashboard/MemberDashboard/ApprovedBookings.jsx';
import ManageCourts from '../pages/Dashboard/DashBoardHome/Admin/ManageCourts/ManageCourts.jsx';
import PaymentPage from '../pages/Dashboard/Payment/PaymentPage.jsx';
import PaymentHistory from '../pages/Dashboard/MemberDashboard/PaymentHistory.jsx';
import FinalizedBookings from '../pages/Dashboard/MemberDashboard/FinalizedBookings.jsx';
import Announcement from '../pages/Dashboard/DashBoardHome/Admin/Announcement.jsx';
import ManageCoupons from '../pages/Dashboard/DashBoardHome/Admin/ManageCoupons.jsx';
import About from '../pages/About.jsx';
import ContactPage from '../pages/ContactUsPage.jsx';
import BlogPage from '../pages/BlogPage.jsx';
import ErrorPage from '../components/Shared/ErrorPage.jsx';
import AdminProfile from '../pages/Dashboard/DashBoardHome/Admin/AdminProfile.jsx';
import ManageConfirmBookings from '../pages/Dashboard/DashBoardHome/Admin/ManageConfirmBookings.jsx';


export const router = createBrowserRouter(
    [
        {
            path: "/",
            element: <MainLayout />,
            errorElement: <ErrorPage />,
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
                    path: "about",
                    element: <About />
                },
                {
                    path: "contactUs",
                    element: <ContactPage />
                },
                {
                    path: "blog",
                    element: <BlogPage />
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
                    // index: true,
                    element: <UserProfile />
                },
                {
                    path: "myBookings",
                    element: <PendingBookings />
                },
                {
                    path: "manageBookings",
                    element: <AdminRoute><ManageBookingsPage /></AdminRoute>
                },
                {
                    path: "manageCourts",
                    element: <AdminRoute><ManageCourts /></AdminRoute>
                },
                {
                    path: "manageMembers",
                    element: <AdminRoute><ManageMembers /></AdminRoute>
                },
                {
                    path: "manageCoupons",
                    element: <AdminRoute><ManageCoupons /></AdminRoute>
                },
                {
                    path: "adminProfile",
                    element: <AdminRoute><AdminProfile /></AdminRoute>
                },
                {
                    path: "manageUsers",
                    element: <AdminRoute><ManageUsersPage /></AdminRoute>
                },
                {
                    path: "manageConfirmBookings",
                    element: <AdminRoute><ManageConfirmBookings /></AdminRoute>
                },
                {
                    path: "announcement",
                    element: <Announcement />
                },
                // {
                //     path: "manageUsers",
                //     element: <ManageUsersPage />
                // },
                {
                    path: "approveBookings",
                    element: <ApprovedBookings />
                },
                {
                    path: "paymentPage/:bookingId",
                    element: <PaymentPage />
                },
                {
                    path: "paymentHistory",
                    element: <PaymentHistory />
                },
                {
                    path: "finalizedBookings",
                    element: <FinalizedBookings />
                },

            ]
        }
    ]
)