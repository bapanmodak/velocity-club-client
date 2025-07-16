import React from 'react';
import { Link, useRouteError } from 'react-router-dom';
import { motion } from 'framer-motion';

const ErrorPage = () => {
    const error = useRouteError();

    return (
        <motion.div
            className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-red-100 via-white to-red-100 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="text-7xl font-bold text-red-600 mb-4">Oops!</h1>
            <p className="text-2xl text-gray-800 mb-2">Something went wrong.</p>
            {error?.status && (
                <p className="text-lg text-red-500 mb-4">Error: {error.status} - {error.statusText || "Unexpected Error"}</p>
            )}
            <Link to="/" className="px-6 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-all duration-300">
                Go back to Home
            </Link>
        </motion.div>
    );
};

export default ErrorPage;
