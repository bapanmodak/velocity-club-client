import React from 'react';

// Dummy data array. In a real application, you would fetch this from your backend API.
const reviewsData = [
    {
        id: 1,
        name: 'John Doe',
        role: 'Tennis Member',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
        rating: 5,
        review: 'The clay courts at Velocity Club are top-notch! I\'ve been a member for two years, and the coaching staff has significantly improved my game. The online booking system is also super easy to use.',
    },
    {
        id: 2,
        name: 'Jane Smith',
        role: 'Parent of Academy Player',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e',
        rating: 5,
        review: 'My son joined the junior football program, and he absolutely loves it. The coaches are fantastic with kids, and the facilities are safe and well-maintained. Highly recommended for young athletes.',
    },
    {
        id: 3,
        name: 'Samuel Green',
        role: 'Cricket & Badminton Player',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704f',
        rating: 4,
        review: 'A great atmosphere for a game of badminton with friends or net practice for cricket. The facilities are always clean, and the staff is friendly and helpful. Definitely the best club in the area.',
    },
];


const Review = () => {
    return (
        <section className="bg-gray-50 dark:bg-gray-900 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
                        What Our Members Are Saying
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                        Hear from our satisfied members about our facilities and community.
                    </p>
                </div>

                {/* Reviews Grid */}
                <div className="mt-12 grid gap-8 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
                    {reviewsData.map((item) => (
                        <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col transform hover:scale-105 transition-transform duration-300">
                            <div className="flex-grow">
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                    "{item.review}"
                                </p>
                            </div>
                            <div className="mt-6 flex items-center">
                                <img className="w-14 h-14 rounded-full object-cover" src={item.avatar} alt={item.name} />
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{item.name}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{item.role}</p>
                                    <div className="mt-1 text-yellow-500 text-xl" aria-label={`Rating: ${item.rating} out of 5 stars`}>
                                        {'★'.repeat(item.rating)}
                                        {'☆'.repeat(5 - item.rating)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Review;