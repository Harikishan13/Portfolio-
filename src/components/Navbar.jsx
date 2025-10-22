import React, { useState } from 'react';
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { Link } from 'react-scroll';

const Navbar = () => {
  const [menu, changeMenu] = useState(false);

  const items = [
    { id: 1, text: 'Home', to: "home" },
    { id: 2, text: 'About', to: "about" },
    { id: 3, text: 'Skills', to: "skills" },
    { id: 4, text: 'Projects', to: "projects" },
    { id: 5, text: 'Contact', to: "contact" }
  ];

  return (
    <div className='fixed top-0 w-full z-50 shadow-md'
      style={{
        backgroundImage: 'linear-gradient(90deg, #1E3A8A, #9333EA)', 
      }}>
    
      <div className='container mx-auto p-5 hidden md:flex justify-between items-center'>
        <div className='text-2xl font-bold text-white ml-6'>
          Portfolio
        </div>
        <ul className='hidden md:flex space-x-10 items-center list-none text-lg font-bold text-white'>
          {items.map(({ id, text, to }) => (
            <li key={id} className='hover:text-purple-300 duration-200 cursor-pointer'>
              <Link to={to} smooth={true} duration={500} offset={-60} spy={true} activeClass="text-purple-300 border-b-2 border-purple-300">{text}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className='flex w-full justify-between items-center md:hidden p-4 shadow-md'>
        <div className='text-xl font-bold text-white'>
          Portfolio
        </div>
        <div onClick={() => changeMenu(!menu)} className='cursor-pointer'>
          {menu ? (
            <IoMdClose size={30} className='text-white' />
          ) : (
            <IoMdMenu size={30} className='text-white' />
          )}
        </div>
      </div>

      {menu && (
        <div className='md:hidden flex flex-col items-center bg-[#1E3A8A] text-white text-lg p-6 w-full shadow-lg'>
          {items.map(({ id, text, to }) => (
            <li key={id} className='w-full text-center list-none py-2 hover:text-purple-300 cursor-pointer'>
              <Link to={to} smooth={true} duration={500} offset={-80} spy={true} onClick={() => changeMenu(false)}>
                {text}
              </Link>
            </li>
          ))}
        </div>
      )}
    </div>
  );
};

export default Navbar;
