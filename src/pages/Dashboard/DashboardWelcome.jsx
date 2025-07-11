import React from 'react';
import axiosInstance from '../../hooks/UseAuth';

const DashboardWelcome = () => {
    const { user } = axiosInstance();
    // const [role] = useRole();

    return (
        <div>
            <h1 className="text-4xl font-bold font-display text-text">
                Welcome back, <span className="text-primary">{user?.displayName}!</span>
            </h1>
            <p className="mt-4 text-lg text-text/80">
                {/* You are logged in as a/an <span className="font-bold uppercase">{role}</span>. */}
            </p>
            <p className="mt-2 text-text/80">
                Select an option from the sidebar to get started.
            </p>

        </div>
    );
};

export default DashboardWelcome;