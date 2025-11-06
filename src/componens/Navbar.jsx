import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '/img/react-logo.png'
import { FaBars } from "react-icons/fa6";
import ThemeToggleButton from '../contexts/ThemeToggleButton';

function Navbar() {

    const [toggle, setToggle] = useState(false);
    const [username, setUsername] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const stored = localStorage.getItem('username');
        if (stored) setUsername(stored);
    }, []);

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        setUsername(null);
        navigate('/');
    };

    const handletoggle = () => {
        setToggle(!toggle);
    };

    return (
        <nav className='shadow-lg py-5 md:p-0 relative bg-white dark:bg-gray-900'>
            <div className='container mx-auto'>
                <div className='md:flex md:items-center md:justify-between'>

               
                    <Link to='/' className='flex items-center text-2xl font-bold text-gray-800 dark:text-white'>
                        <img src={Logo} alt='reactdev logo' />
                        Pond Dev
                    </Link>

               
                    <FaBars
                        onClick={handletoggle}
                        className="absolute top-10 right-5 cursor-pointer md:hidden text-gray-800 dark:text-white"
                    />

                    <ul className={`flex-col md:flex md:flex-row md:items-center gap-3 
                        ${toggle ? "flex" : "hidden"} md:flex mt-4 md:mt-0`}>

                        <li className="my-2 mx-3 hover:text-blue-500 text-gray-800 dark:text-gray-200">
                            <Link to="/">Home</Link>
                        </li>

                        <li className="my-2 mx-3 hover:text-blue-500 text-gray-800 dark:text-gray-200">
                            <Link to="/about">About</Link>
                        </li>

                        <li className="my-2 mx-3 hover:text-blue-500 text-gray-800 dark:text-gray-200">
                            <Link to="/services">Services</Link>
                        </li>

                        <li className="my-2 mx-3 hover:text-blue-500 text-gray-800 dark:text-gray-200">
                            <Link to="/blog">Blog</Link>
                        </li>

                        {!username && (
                            <li className="my-2 mx-3 px-4 py-1.5 rounded-xl bg-white text-gray-800 shadow-sm 
                                border border-gray-200 hover:bg-gray-100 transition hover:text-blue-500">
                                <Link to="/login">เข้าสู่ระบบ</Link>
                            </li>
                        )}

                        {username && (
                            <>
                                <li className="my-2 mx-3 text-blue-500 dark:text-white font-semibold">
                                    Hello! {username}
                                </li>

                                <li>
                                    <button
                                        onClick={logout}
                                        className="my-2 mx-3 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl"
                                    >
                                        Logout
                                    </button>
                                </li>
                            </>
                        )}

                        <li className="my-2 mx-3">
                            <ThemeToggleButton />
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
