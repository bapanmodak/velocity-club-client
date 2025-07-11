// src/pages/Dashboard/User/UserProfile.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import axiosInstance from '../../../../hooks/UseAuth';

const UserProfile = () => {
    const { user } = axiosInstance();
    const [userInfo, setUserInfo] = useState(null);

    useEffect(() => {
        if (user?.email) {
            axios.get(`http://localhost:5000/users/${user.email}`)
                .then(res => setUserInfo(res.data))
                .catch(err => console.log(err));
        }
    }, [user]);

    if (!userInfo) return <p className="text-center mt-10">লোড হচ্ছে...</p>;

    return (
        <div className="max-w-xl mx-auto bg-white shadow-md p-6 rounded-lg">
            <div className="flex flex-col items-center">
                <img
                    src={userInfo.photo || 'https://i.ibb.co/2n0vTkm/default-user.png'}
                    alt="User"
                    className="w-28 h-28 rounded-full mb-4 border-4 border-blue-400"
                />
                <h2 className="text-2xl font-bold">{userInfo.name}</h2>
                <p className="text-gray-600">{userInfo.email}</p>
                <p className="mt-2 text-sm text-gray-500">
                    নিবন্ধনের তারিখ: {new Date(userInfo.createdAt).toLocaleDateString('bn-BD')}
                </p>
            </div>
        </div>
    );
};

export default UserProfile;
