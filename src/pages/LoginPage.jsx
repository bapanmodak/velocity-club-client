import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import axiosInstance from '../hooks/useAuth';
import Button from '../components/Shared/Button';
import { useForm } from 'react-hook-form';
import SocialLogin from '../components/Shared/SocialLogin';

// Illustration component
const LoginIllustration = () => (
    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}>
        <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-white font-display">Velocity Club</h1>
            <p className="text-gray-200 mt-4 max-w-sm mx-auto">The ultimate destination for sports enthusiasts.</p>
        </div>
    </motion.div>
);

const LoginPage = () => {
    const { login } = axiosInstance();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";
    const { register, handleSubmit, formState: { errors } } = useForm();

    // Framer Motion Variants (Register page-er motoi)
    const formVariants = {
        hidden: { y: 50, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut",
                when: "beforeChildren",
                staggerChildren: 0.1
            }
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 },
    };

    const onSubmit = async ({ email, password }) => {
        try {
            await login(email, password);
            Swal.fire({
                title: "Logged In!",
                text: "Welcome back to Velocity Club!",
                icon: "success",
                timer: 2000,
                showConfirmButton: false,
            });
            navigate(from, { replace: true });
        } catch (error) {
            Swal.fire({
                title: "Login Failed",
                text: error.message,
                icon: "error",
            });
        }
    };



    return (
        <div className="min-h-screen flex bg-background">
            {/* Left Column */}
            <div className="hidden lg:flex w-1/2 items-center justify-center bg-primary p-12">
                <LoginIllustration />
            </div>

            {/* Right Column (Login Form with Staggered Animation) */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8">
                <motion.div
                    variants={formVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full max-w-md"
                >
                    <div className="bg-background dark:bg-gray-800 shadow-xl rounded-2xl px-8 pt-6 pb-8">
                        <form onSubmit={handleSubmit(onSubmit)}>

                            <motion.div variants={itemVariants} className="mb-8 text-center">
                                <h2 className="text-3xl font-bold font-display text-text">
                                    Welcome Back!
                                </h2>
                            </motion.div>

                            {/* email */}
                            <div className="space-y-6">
                                <motion.div variants={itemVariants}>
                                    <label className="block text-text text-sm font-bold mb-2" htmlFor="email">
                                        Email Address
                                    </label>
                                    <input
                                        {...register("email", { required: "Email is required" })}
                                        id="email"
                                        type="email"
                                        name="email"
                                        placeholder="your-email@example.com"
                                        className="appearance-none border border-gray-300 dark:border-gray-600 rounded-lg w-full py-3 px-4 bg-gray-100 dark:bg-gray-700 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-primary" />
                                </motion.div>

                                <motion.div variants={itemVariants}>
                                    <div className="flex justify-between items-center">
                                        <label className="block text-text text-sm font-bold" htmlFor="password">
                                            Password
                                        </label>
                                        <a href="#" className="inline-block align-baseline font-bold text-sm text-primary hover:text-opacity-80">
                                            Forgot Password?
                                        </a>
                                    </div>
                                    <input
                                        {...register("password", {
                                            required: "Password is required",
                                            minLength: {
                                                value: 6,
                                                message: "Password must be at least 6 characters"
                                            },
                                            pattern: {
                                                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/,
                                                message: "Must include capital, small letter & number"
                                            }
                                        })}
                                        id="password"
                                        type="password"
                                        name="password"
                                        placeholder="••••••••••••"
                                        className="mt-2 appearance-none border border-gray-300 dark:border-gray-600 rounded-lg w-full py-3 px-4 bg-gray-100 dark:bg-gray-700 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-primary" />
                                    {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
                                </motion.div>
                            </div>

                            <motion.div variants={itemVariants} className="mt-8">
                                <Button type="submit" className="w-full">
                                    Sign In
                                </Button>
                            </motion.div>



                        </form>
                        <motion.div variants={itemVariants} className="mt-8">
                            <SocialLogin />
                        </motion.div>
                        <motion.p variants={itemVariants} className="text-center text-text/80 mt-6">
                            Don't have an account?{' '}
                            <Link to="/register" className="font-bold text-primary hover:underline">
                                Sign Up
                            </Link>
                        </motion.p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LoginPage;