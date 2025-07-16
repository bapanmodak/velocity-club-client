import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCalendar, FiUser } from 'react-icons/fi';

// Sample data for blog posts. You will fetch this from your backend.
const blogPosts = [
    {
        id: 1,
        title: "5 Tips to Instantly Improve Your Tennis Serve",
        image: "https://placehold.co/600x400/0052FF/FFFFFF?text=Tennis",
        excerpt: "Mastering the serve is crucial in tennis. Here are 5 professional tips to add power and accuracy to your game, straight from our expert coaches.",
        author: "John Doe",
        date: "July 10, 2025"
    },
    {
        id: 2,
        title: "The Importance of a Proper Warm-Up Routine",
        image: "https://placehold.co/600x400/FFA500/FFFFFF?text=Warm-Up",
        excerpt: "A good warm-up prevents injuries and prepares your body for peak performance. Learn the best routines from our experts before you hit the court.",
        author: "Jane Smith",
        date: "July 05, 2025"
    },
    {
        id: 3,
        title: "Choosing the Right Racquet for Your Playing Style",
        image: "https://placehold.co/600x400/14532D/FFFFFF?text=Gear",
        excerpt: "Your racquet is an extension of your arm. We break down the key factors to consider when choosing the perfect one based on your playing style.",
        author: "Peter Jones",
        date: "June 28, 2025"
    },
    {
        id: 4,
        title: "Nutrition for Athletes: What to Eat Before a Match",
        image: "https://placehold.co/600x400/EF4444/FFFFFF?text=Nutrition",
        excerpt: "Fueling your body correctly can make all the difference. Discover the best foods to eat for optimal energy and performance on game day.",
        author: "Emily White",
        date: "June 20, 2025"
    },
    {
        id: 5,
        title: "The Mental Game: How to Stay Focused Under Pressure",
        image: "https://placehold.co/600x400/6366F1/FFFFFF?text=Focus",
        excerpt: "Success in sports is as much mental as it is physical. Learn techniques to improve your focus, build resilience, and perform your best when it matters.",
        author: "Mike Brown",
        date: "June 15, 2025"
    },
    {
        id: 6,
        title: "Post-Workout Recovery: The Key to Consistent Progress",
        image: "https://placehold.co/600x400/F59E0B/FFFFFF?text=Recovery",
        excerpt: "What you do after your workout is just as important as the workout itself. Explore the best recovery strategies to help your muscles repair and grow.",
        author: "Sarah Green",
        date: "June 10, 2025"
    },
];

const BlogPage = () => {
    // Animation variants for the container and items
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
    };

    return (
        <div className="bg-background dark:bg-gray-900 text-text">
            {/* Hero Section */}
            {/* <div className="bg-gray-100 dark:bg-gray-800 text-center py-20 md:py-32">
                <motion.h1
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7 }}
                    className="text-5xl md:text-7xl font-extrabold font-display"
                >
                    Our Blog
                </motion.h1>
                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="mt-4 text-lg max-w-2xl mx-auto text-text/80"
                >
                    Stay updated with the latest news, tips, and stories from the world of sports.
                </motion.p>
            </div> */}

            <div className="bg-primary text-white text-center py-20 md:py-32">
                <motion.h1
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7 }}
                    className="text-5xl md:text-7xl font-extrabold font-display"
                >
                    Our Blog
                </motion.h1>
                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="mt-4 text-lg max-w-2xl mx-auto"
                >
                    Stay updated with the latest news, tips, and stories from the world of sports.
                </motion.p>
            </div>

            {/* Blog Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {blogPosts.map(post => (
                        <motion.div
                            key={post.id}
                            variants={itemVariants}
                            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col group"
                        >
                            <div className="overflow-hidden">
                                <img src={post.image} alt={post.title} className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold font-display mb-2 hover:text-primary transition-colors">
                                    <Link to={`/blog/${post.id}`}>{post.title}</Link>
                                </h3>
                                <p className="text-text/70 mb-4 flex-grow">{post.excerpt}</p>
                                <div className="text-sm text-text/60 border-t border-gray-200 dark:border-gray-700 pt-4 mt-auto flex justify-between items-center">
                                    <span className="flex items-center gap-2"><FiUser /> {post.author}</span>
                                    <span className="flex items-center gap-2"><FiCalendar /> {post.date}</span>
                                </div>
                                <Link to={`/blog`} className="mt-4 font-semibold text-primary inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                                    Read More <FiArrowRight />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default BlogPage;
