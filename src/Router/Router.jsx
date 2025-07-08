import React from 'react';
import { createBrowserRouter } from 'react-router';
import AuthLayout from '../layouts/AuthLayout';
import HomePage from '../pages/HomePage';
import MainLayout from '../Layouts/MainLayout';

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
            ]
        },

        // Auth 
        {
            path: "/auth",
            element: <AuthLayout />,
            children: []
        }
    ]
)