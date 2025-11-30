import React, { use, useContext } from 'react';
import { Link, NavLink } from 'react-router';
import "./Navbar.css"
import { AuthContext } from './../provider/AuthProvider';

const Navbar = () => {
    const { user, logOut } = useContext(AuthContext);
    // console.log(user);

    const handleLogOut = () => {
        // console.log("Hello");
        logOut()
            .then(res => {
                alert("You are successfully logged out")
            })
            .catch(err => console.log(err))
    }

    const links = <>
        <NavLink to="/"><li>Home</li></NavLink>
        <NavLink to="/allproduct"><li>All Product</li></NavLink>
        <NavLink to="/myproduct"><li>My Product</li></NavLink>
    </>
    return (
        <div className='shadow-sm bg-white'>
            <div className="navbar max-w-7xl mx-auto m-2 p-2">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <a className="btn btn-ghost text-xl">XchangeCart</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-6">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    {user && <p className='mx-2'>{user.displayName}</p>}
                    {
                        user &&
                        <div className="avatar">
                            <div className="ring-primary ring-offset-base-100 w-10 mx-6 rounded-full ring-2 ring-offset-2">
                                <img src={user.photoURL ? user.photoURL : null} />
                            </div>
                        </div>
                    }
                    {
                        user ? <button onClick={handleLogOut} className="btn btn-outline">Logout</button>
                            : <Link to="/login" className="btn btn-primary">Login</Link>
                    }

                </div>
            </div>
        </div>
    );
};

export default Navbar;