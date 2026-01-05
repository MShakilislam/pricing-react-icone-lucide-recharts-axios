import React, { useState } from 'react';
import Link from './Link';
import { Menu, X } from 'lucide-react';

const navData = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "About", path: "/about" },
    { id: 3, name: "Services", path: "/services" },
    { id: 4, name: "Blog", path: "/blog" },
    { id: 5, name: "Contact", path: "/contact" }
];



const NavBar = () => {
    const [open, setOpen] = useState(false)
    const Links = navData.map(data => <Link key={data.id} data={data}></Link>)
    return (
        <nav className='flex justify-between mx-10 text-black mt-5'>
            <span className='flex' onClick={() => setOpen(!open)}>
                {
                    open ?
                        <X className='md:hidden'></X> :
                        <Menu className='md:hidden'></Menu>
                }
                <ul className={`md:hidden absolute z-10 duration-1000 bg-amber-600 ${open ? "top-10" : "-top-40"}`}>
                    {Links}
                </ul>
                <h1 className='ml-4'>My Navbar</h1>
            </span>
            <ul className='md:flex hidden'>
                {
                    Links
                }
            </ul>
            <button>Login</button>
        </nav>
    );
};

export default NavBar;
