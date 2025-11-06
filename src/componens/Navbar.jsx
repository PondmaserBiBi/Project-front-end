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
        <nav className='shadow-lg py-5 md:p-0 relative dark:bg-zinc-900 dark:text-white transition-all duration-500'>
            <div className='container mx-auto'>
                <div className='flex flex-col md:flex-row md:justify-between md:items-center'>


                    <Link to='/' className='flex items-center text-2xl'>
                        <img src={Logo} alt='reactdev logo' />
                        Pond Dev
                    </Link>


                    <FaBars
                        onClick={handletoggle}
                        className="absolute top-10 right-5 cursor-pointer md:hidden text-gray-800 dark:text-white"
                    />

                    <ul className={`flex-col md:flex md:flex-row md:items-center 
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
                            <li className='inline-block my-2 mx-3'>
                                <Link className='px-4 py-2 bg-white text-gray-700 rounded-xl  hover:bg-gray-300 hover:text-blue-500 transition shadow cursor-pointer inline-block dark:bg-zinc-700 dark:text-white' to="/login">เข้าสู่ระบบ</Link>
                            </li>
                        )}

                        {username && (
                            <>
                                <li className="my-2 mx-3 text-blue-500 dark:text-blue-500 font-semibold ">
                                    Hello! {username}
                                </li>

                                <li>
                                    <button
                                        onClick={logout}
                                        className="my-2 mx-3 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl cursor-pointer "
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
