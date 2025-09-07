import { Utensils } from 'lucide-react';
import React from 'react';
import auth from '../../firebase.init';
import { useAuthState } from 'react-firebase-hooks/auth';
import { signOut } from 'firebase/auth';
import { FaUser } from 'react-icons/fa';
import { Link } from 'react-router';

const Navbar = () => {
    const [user] = useAuthState(auth);

    const logOut = () => {
        signOut(auth);
    };


    return (
        <header className="bg-stone-800 shadow-md shadow-amber-300">
            <nav className="navbar flex justify-between items-center p-4">
                <a href="#" className="nav-logo flex gap-2 items-center pl-[20px]">
                    <Utensils className="h-[27px] text-white w-6" />
                    <h2 className="logo-text text-white">UPTOWN</h2>
                </a>
                <ul className="nav-menu flex gap-4 pr-[20px]">
                    <li className="nav-item">
                        <a href="#" className="nav-link text-white">Home</a>
                    </li>
                    <li className="nav-item">
                        <a href="#about" className="nav-link text-white">About</a>
                    </li>
                    <li className="nav-item">
                        <a href="#dishes" className="nav-link text-white">Dishes</a>
                    </li>
                    <li className="nav-item">
                        <a href="#discover" className="nav-link text-white">Discover</a>
                    </li>
                    <li className="nav-item">
                        <a href="#contact" className="nav-link text-white">Contact</a>
                    </li>
                    <li className="nav-item">
                        <a href="#footer" className="nav-link text-white">Footer</a>
                    </li>
                </ul>
                <div className="text-lg text-white hover:text-amber-300 sm:flex items-center gap-4 pr-[20px]">
                    {user ? (
                        <button onClick={logOut} className="flex items-center gap-2">
                            <FaUser />
                            LogOut
                        </button>
                    ) : (
                        <Link to="/Login" className="flex items-center gap-2">
                            <FaUser />
                            Login
                        </Link>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Navbar;