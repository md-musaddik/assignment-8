import React from 'react';
import logo from '../src/assets/logo.png'
import gitImg from '../src/assets/fi_2111432.png'
import { Link } from 'react-router';
const NavBar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm px-7">
                <div className="navbar-start">
                    <img className='h-[50px]' src={logo} alt="" />
                    <a className="text-xl font-bold text-[#632EE3]">HERO.IO</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 space-x-5">
                        <Link to={'/'}>Home</Link>
                        <Link to={'/apps'}>Apps</Link>
                        <Link to={'/installation'}>Installation</Link>

                    </ul>
                </div>
                <div className="navbar-end">
                    <img src={gitImg} alt="" />
                    <a className="btn bg-[#632EE3] text-white">Contribute</a>
                </div>
            </div>
        </div>
    );
};

export default NavBar;