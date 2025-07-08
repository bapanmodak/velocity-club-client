import React, { useState } from 'react';
import logo from '../../assets/logo.png';
import { IoMdClose, IoMdMenu } from 'react-icons/io';
import { Link, NavLink } from 'react-router';
import Button from '../Shared/Button';


const NavBar = () => {

    const [isOpen, setIsOpen] = useState(false);

    const links = <>
        <li> <NavLink> Home </NavLink> </li>
        <li> <NavLink> Courts</NavLink> </li>
        <li> <NavLink> About </NavLink> </li>
        <li> <NavLink> Contact </NavLink> </li>
        <li> <NavLink> Blog </NavLink> </li>
    </>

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
                <nav className="">
                    <ul className="hidden md:flex gap-8 uppercase">
                        {links}
                    </ul>

                </nav>

                {/* Auth Buttons */}
                <div className="space-x-6 *:sm:bg-primary **:md:bg-primary">
                    {/* Login */}
                    <Link>
                        <Button>Login</Button>
                    </Link>
                    {/* register */}
                    <Link className=''>
                        <Button>Register</Button>
                    </Link>
                    {/* <Link className=''>
                        <button className="bg-primary btn btn-sm md:btn border-0 md:border-0">Register</button>
                    </Link> */}
                </div>

            </div>
        </div>
    );
};

export default NavBar;



