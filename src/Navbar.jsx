import React, { useState } from 'react';
import img from '../src/assets/heart.png';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setisOpen] = useState(false);

  return (
    <div>
      <div className='h-24 bg-[#041C33] flex justify-center'>
        <div className='absolute bg-white w-10/12 rounded-xl flex items-center py-4 justify-between'>
          <div className='flex gap-2'>
            <img className='w-9' src={img} alt="" />
            <p className='text-2xl'><span className='font-bold'>Medi</span>tics</p>
          </div>

          <div className="space-x-10 hidden md:block">
            <Link to="/" className="text-black hover:text-blue-400">Home</Link>
            <Link to="/about" className="text-black hover:text-blue-400">About</Link>
            <Link to="/services" className="text-black hover:text-blue-400">Services</Link>
            <Link to="/pages" className="text-black hover:text-blue-400">Pages</Link>
            <Link to="/blog" className="text-black hover:text-blue-400">Blog</Link>
            <Link to="/contact" className="text-black hover:text-blue-400">Contact</Link>
          </div>

          <div className='bg-lime-200 hidden md:block mr-16 py-3 px-5 rounded-xl cursor-pointer font-bold'>
            <p>Book A APPOINTMENT</p>
          </div>

          <div className="md:hidden">
            <button onClick={() => setisOpen(!isOpen)} className='text-3xl px-4'>
              {isOpen ? '✖' : '☰'}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="bg-blue-400 w-full text-center py-4 space-y-2 absolute top-20 md:hidden">
          <Link to="/" className="block text-white hover:text-gray-100">Home</Link>
          <Link to="/about" className="block text-white hover:text-gray-100">About</Link>
          <Link to="/services" className="block text-white hover:text-gray-100">Services</Link>
          <Link to="/pages" className="block text-white hover:text-gray-100">Pages</Link>
          <Link to="/blog" className="block text-white hover:text-gray-100">Blog</Link>
          <Link to="/contact" className="block text-white hover:text-gray-100">Contact</Link>
        </div>
      )}
    </div>
  );
};

export default Navbar;
