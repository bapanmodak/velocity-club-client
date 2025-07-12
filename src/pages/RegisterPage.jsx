// import React from 'react';
// import { Link, useNavigate } from 'react-router';
// import { motion } from 'framer-motion';
// import Swal from 'sweetalert2';
// import Button from '../components/Shared/Button';
// import { useForm } from 'react-hook-form';
// import SocialLogin from '../components/Shared/SocialLogin';
// import useAxios from '../hooks/UseAxios';
// import UseAuth from '../hooks/UseAuth';


// const RegisterPage = () => {
//     const { createUser, updateUser } = UseAuth();
//     const navigate = useNavigate();
//     const { register, handleSubmit, formState: { errors } } = useForm();
//     const axiosInstance = useAxios();

//     // Framer Motion Variants
//     const formVariants = {
//         hidden: { y: 50, opacity: 0 },
//         visible: {
//             y: 0,
//             opacity: 1,
//             transition: {
//                 duration: 0.6,
//                 ease: "easeOut",
//                 when: "beforeChildren",
//                 staggerChildren: 0.1
//             }
//         },
//     };

//     const itemVariants = {
//         hidden: { y: 20, opacity: 0 },
//         visible: { y: 0, opacity: 1 },
//     };

//     const onSubmit = async (data) => {
//         try {
//             const { name, photoURL, email, password } = data;
//             // update userInfo in the database
//             const userInfo = {
//                 name: name,
//                 photoURL: photoURL,
//                 email: data.email,
//                 role: "user",
//                 created_at: new Date().toISOString(),
//                 last_log_id: new Date().toISOString(),
//             }

//             const userRes = await axiosInstance.post("/users", userInfo)
//             console.log(userRes.data);


//             await createUser(email, password)
//             await updateUser({ displayName: name, photoURL });
//             Swal.fire("Success!", "Account created successfully", "success");
//             navigate("/")
//         }
//         catch (error) {
//             Swal.fire({
//                 icon: "error",
//                 title: "Oops...",
//                 text: error.message || "Something went wrong!",
//             });
//         }

//     };

//     return (
//         <div className="min-h-screen flex bg-background">
//             {/* Left Column (Illustration) */}
//             <div className="hidden lg:flex w-1/2 items-center justify-center bg-primary p-12">
//                 <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}>
//                     <div className="text-center">
//                         <h1 className="text-4xl lg:text-5xl font-bold text-white font-display">Join Velocity Club</h1>
//                         <p className="text-gray-200 mt-4 max-w-sm mx-auto">Start your journey with us today and unlock your potential.</p>
//                     </div>
//                 </motion.div>
//             </div>

//             {/* Right Column (Register Form) */}
//             <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8">
//                 <div className="w-full max-w-md bg-background dark:bg-gray-800 shadow-xl rounded-2xl px-8 pt-6 pb-8">
//                     {/* form */}
//                     <motion.form
//                         onSubmit={handleSubmit(onSubmit)}
//                         variants={formVariants}
//                         initial="hidden"
//                         animate="visible"
//                         className=""
//                     >
//                         <motion.div variants={itemVariants} className="mb-8 text-center">
//                             <h2 className="text-3xl font-bold font-display text-text">
//                                 Create Your Account
//                             </h2>
//                         </motion.div>

//                         {/* name */}
//                         <div className="space-y-4">
//                             <motion.div variants={itemVariants}>
//                                 <label className="block text-text text-sm font-bold mb-2" htmlFor="name">Full Name</label>
//                                 <input
//                                     {...register("name", { required: "Name is required" })}
//                                     id="name"
//                                     type="text"
//                                     name="name"
//                                     placeholder="Your full name"
//                                     className="appearance-none border border-gray-300 dark:border-gray-600 rounded-lg w-full py-3 px-4 bg-gray-100 dark:bg-gray-700 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-primary" />
//                             </motion.div>

//                             {/* photo url */}
//                             <motion.div variants={itemVariants}>
//                                 <label className="block text-text text-sm font-bold mb-2" htmlFor="photoURL">Photo URL</label>
//                                 <input
//                                     {...register("photoURL", { required: "PhotoURL is required" })}
//                                     id="photoURL"
//                                     type="url"
//                                     name="photoURL"
//                                     placeholder="https://example.com/photo.jpg"
//                                     className="appearance-none border border-gray-300 dark:border-gray-600 rounded-lg w-full py-3 px-4 bg-gray-100 dark:bg-gray-700 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-primary" />
//                             </motion.div>

//                             {/* email */}
//                             <motion.div variants={itemVariants}>
//                                 <label className="block text-text text-sm font-bold mb-2" htmlFor="email">Email Address</label>
//                                 <input
//                                     {...register("email", { required: "Email is required" })}
//                                     id="email"
//                                     type="email"
//                                     name="email"
//                                     placeholder="your-email@example.com"
//                                     className="appearance-none border border-gray-300 dark:border-gray-600 rounded-lg w-full py-3 px-4 bg-gray-100 dark:bg-gray-700 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-primary" />
//                             </motion.div>

//                             {/* password */}
//                             <motion.div variants={itemVariants}>
//                                 <label className="block text-text text-sm font-bold mb-2" htmlFor="password">Password</label>
//                                 <input
//                                     {...register("password", {
//                                         required: "Password is required",
//                                         minLength: {
//                                             value: 6,
//                                             message: "Password must be at least 6 characters"
//                                         },
//                                         pattern: {
//                                             value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/,
//                                             message: "Must include capital, small letter & number"
//                                         }
//                                     })}
//                                     id="password"
//                                     type="password"
//                                     name="password"
//                                     placeholder="••••••••••••"
//                                     className="appearance-none border border-gray-300 dark:border-gray-600 rounded-lg w-full py-3 px-4 bg-gray-100 dark:bg-gray-700 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-primary" />
//                                 {errors.password && (
//                                     <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
//                                 )}
//                             </motion.div>
//                         </div>
//                         {/* submit button */}
//                         <motion.div variants={itemVariants} className="mt-8">
//                             <Button type="submit" className="w-full">
//                                 Create Account
//                             </Button>
//                         </motion.div>

//                         {/* redirect to sign in page */}

//                     </motion.form>
//                     <motion.div variants={itemVariants} className="mt-8">
//                         <SocialLogin />
//                     </motion.div>
//                     <motion.p variants={itemVariants} className="text-center text-text/80 mt-6">
//                         Already have an account?{' '}
//                         <Link to="/login" className="font-bold text-primary hover:underline">
//                             Sign In
//                         </Link>
//                     </motion.p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default RegisterPage;


import React from 'react';
import { Link, useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import Button from '../components/Shared/Button';
import { useForm } from 'react-hook-form';
import SocialLogin from '../components/Shared/SocialLogin';
import useAxios from '../hooks/UseAxios';
import UseAuth from '../hooks/useAuth';



const RegisterPage = () => {
    const { createUser, updateUser } = UseAuth();
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const axiosInstance = useAxios();
    const from = location.state?.from || '/';

    // Framer Motion Variants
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

    const onSubmit = async (data) => {

        await createUser(data.email, data.password)
            .then(async (result) => {
                console.log(result.user);
                const userInfo = {
                    email: data.email,
                    role: 'user', // default role
                    created_at: new Date().toISOString(),
                    last_log_in: new Date().toISOString(),
                    name: data.displayName
                }
                const userRes = await axiosInstance.post("/users", userInfo)
                console.log(userRes.data);

                // update user profile in firebase
                const userProfile = {
                    displayName: data.name,
                    photoURL: data.photoURL
                }
                updateUser(userProfile)
                    .then(() => {
                        console.log('profile name pic updated');
                        navigate(from);
                    })
                    .catch(error => {
                        console.log(error)
                    })
            })
            .catch(error => {
                console.error(error);
            })





    };

    return (
        <div className="min-h-screen flex bg-background">
            {/* Left Column (Illustration) */}
            <div className="hidden lg:flex w-1/2 items-center justify-center bg-primary p-12">
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}>
                    <div className="text-center">
                        <h1 className="text-4xl lg:text-5xl font-bold text-white font-display">Join Velocity Club</h1>
                        <p className="text-gray-200 mt-4 max-w-sm mx-auto">Start your journey with us today and unlock your potential.</p>
                    </div>
                </motion.div>
            </div>

            {/* Right Column (Register Form) */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8">
                <div className="w-full max-w-md bg-background dark:bg-gray-800 shadow-xl rounded-2xl px-8 pt-6 pb-8">
                    {/* form */}
                    <motion.form
                        onSubmit={handleSubmit(onSubmit)}
                        variants={formVariants}
                        initial="hidden"
                        animate="visible"
                        className=""
                    >
                        <motion.div variants={itemVariants} className="mb-8 text-center">
                            <h2 className="text-3xl font-bold font-display text-text">
                                Create Your Account
                            </h2>
                        </motion.div>

                        {/* name */}
                        <div className="space-y-4">
                            <motion.div variants={itemVariants}>
                                <label className="block text-text text-sm font-bold mb-2" htmlFor="name">Full Name</label>
                                <input
                                    {...register("name", { required: "Name is required" })}
                                    id="name"
                                    type="text"
                                    name="name"
                                    placeholder="Your full name"
                                    className="appearance-none border border-gray-300 dark:border-gray-600 rounded-lg w-full py-3 px-4 bg-gray-100 dark:bg-gray-700 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-primary" />
                            </motion.div>

                            {/* photo url */}
                            <motion.div variants={itemVariants}>
                                <label className="block text-text text-sm font-bold mb-2" htmlFor="photoURL">Photo URL</label>
                                <input
                                    {...register("photoURL", { required: "PhotoURL is required" })}
                                    id="photoURL"
                                    type="url"
                                    name="photoURL"
                                    placeholder="https://example.com/photo.jpg"
                                    className="appearance-none border border-gray-300 dark:border-gray-600 rounded-lg w-full py-3 px-4 bg-gray-100 dark:bg-gray-700 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-primary" />
                            </motion.div>

                            {/* email */}
                            <motion.div variants={itemVariants}>
                                <label className="block text-text text-sm font-bold mb-2" htmlFor="email">Email Address</label>
                                <input
                                    {...register("email", { required: "Email is required" })}
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="your-email@example.com"
                                    className="appearance-none border border-gray-300 dark:border-gray-600 rounded-lg w-full py-3 px-4 bg-gray-100 dark:bg-gray-700 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-primary" />
                            </motion.div>

                            {/* password */}
                            <motion.div variants={itemVariants}>
                                <label className="block text-text text-sm font-bold mb-2" htmlFor="password">Password</label>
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
                                    className="appearance-none border border-gray-300 dark:border-gray-600 rounded-lg w-full py-3 px-4 bg-gray-100 dark:bg-gray-700 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-primary" />
                                {errors.password && (
                                    <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                                )}
                            </motion.div>
                        </div>
                        {/* submit button */}
                        <motion.div variants={itemVariants} className="mt-8">
                            <Button type="submit" className="w-full">
                                Create Account
                            </Button>
                        </motion.div>

                        {/* redirect to sign in page */}

                    </motion.form>
                    <motion.div variants={itemVariants} className="mt-8">
                        <SocialLogin />
                    </motion.div>
                    <motion.p variants={itemVariants} className="text-center text-text/80 mt-6">
                        Already have an account?{' '}
                        <Link to="/login" className="font-bold text-primary hover:underline">
                            Sign In
                        </Link>
                    </motion.p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;