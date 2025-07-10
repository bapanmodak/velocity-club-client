import React from 'react';
import { createBrowserRouter } from 'react-router';
import AuthLayout from '../layouts/AuthLayout';
import HomePage from '../pages/HomePage';
import MainLayout from '../Layouts/MainLayout';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage.jsx';
import CourtsPage from '../pages/CourtsPage/CourtsPage.jsx';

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

        // Auth 
        {
            path: "/auth",
            element: <AuthLayout />,
            children: []
        },

        // ==================================
        // DASHBOARD ROUTES (Dashboard Layout)
        // ==================================
        // {
        //     path: '/dashboard',
        //     element: (
        //         <PrivateRoute>
        //             <DashboardLayout />
        //         </PrivateRoute>
        //     ),
        //     children: [
        //         // --- User Routes ---
        //         {
        //             path: 'user-profile',
        //             element: <UserProfile />
        //         },
        //         // ... onnanno user route

        //         // --- Member Routes ---
        //         {
        //             path: 'member-profile',
        //             element: <MemberProfile />
        //         },
        //         // ... onnanno member route

        //         // --- Admin Routes ---
        //         // Nicher route-gulo access korar age user admin kina, sheta check korar jonno
        //         // ekta alada <AdminRoute> component banano best practice.
        //         {
        //             path: 'admin-profile',
        //             element: <AdminProfile />
        //         },
        //         // ... onnanno admin route
        //     ]
        // }
    ]
)