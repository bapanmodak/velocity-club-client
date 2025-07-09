import React, { useState } from 'react';
import logo from '../../assets/logo.png';
import { IoMdClose, IoMdMenu } from 'react-icons/io';
import { Link, NavLink, useNavigate } from 'react-router';
import Button from '../Shared/Button';
import UseAuth from '../../hooks/UseAuth';
import { toast } from 'react-toastify';




const NavBar = () => {

    const [isOpen, setIsOpen] = useState(false);
    const { user, logOut, setUser } = UseAuth();
    const navigate = useNavigate();

    const links = <>
        <li> <NavLink> Home </NavLink> </li>
        <li> <NavLink> Courts</NavLink> </li>
        <li> <NavLink> About </NavLink> </li>
        <li> <NavLink> Contact </NavLink> </li>
        <li> <NavLink> Blog </NavLink> </li>
    </>


    // Sign Out user
    const handleSignOut = () => {
        logOut()
            .then(() => {
                setUser(null);
                toast("LogOut successful");
                navigate("/");
            })
            .catch(error => {
                toast(error)
            })
    }


    return (
        <div>
            <div className=' flex justify-between items-center mx-auto px-4 lg:px-8 py-4 bg-gray-400'>
                <div className="">
                    {/* Logo */}
                    <div className="hidden md:flex gap-1 items-center">
                        <img src={logo}
                            alt=""
                            className='h-10 w-auto rounded-lg' />
                        <h1 className="text-2xl uppercase text-primary">Velocity Club</h1>
                    </div>
                    {/* Responsive menu bar */}
                    <div className="">
                        <div onClick={() => setIsOpen(!isOpen)} className="md:hidden text-black relative z-50">
                            {isOpen ? <IoMdClose size={28} /> : <IoMdMenu size={28} />}

                            {/* Overlay menu */}
                            <div
                                className={`fixed top-16 left-0 w-full bg-gray-300 z-40 overflow-hidden transition-all duration-500 ease-in-out 
                                ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}
                            >
                                <ul className="space-y-4 text-xl font-semibold *:hover:bg-gray-400 *:pl-6 *:rounded *:mx-2 *:py-2 py-4">
                                    {links}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* NavBar */}
                <nav className="text-primary font-semibold">
                    <ul className="hidden md:flex gap-8 uppercase">
                        {links}
                    </ul>

                </nav>

                {/* Auth Buttons */}
                <div className="">

                    {
                        user ? <div className="flex gap-6 items-center">
                            {/* onClick={handleProfile} */}
                            {/* user profile icon */}
                            <img src={user?.photoURL} className='w-[35px] h-[35px] rounded-full cursor-pointer' alt="" data-tooltip-id="my-tooltip" data-tooltip-content={user.displayName} />
                            {/* Sign out button */}
                            <Button onClick={handleSignOut}>Sign Out</Button>
                        </div> :

                            <div className="space-x-6">
                                {/* Login */}
                                <Link to="/login">
                                    <Button>Login</Button>
                                </Link>
                                {/* register */}
                                <Link to="/register" className=''>
                                    <Button>Register</Button>
                                </Link>
                            </div>
                    }
                </div>

            </div>
        </div>
    );
};

export default NavBar;



