import React from 'react';
import img from '../assets/video1.png';
import img2 from '../assets/video2.png';

const Online = () => {
  return (
    <div className="bg-blue-950 px-6 md:px-36 py-16 flex flex-col md:flex-row items-center justify-between gap-12 pb-0">
      <div className="text-white max-w-xl space-y-6">
        <p className="text-blue-500">YOUR HEALTH, YOUR CONVENIENCE</p>
        <h1 className="text-4xl md:text-5xl font-semibold">
          Consult Your Doctor Online – Anytime, Anywhere
        </h1>
        <p className="text-gray-400">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis esse eaque officiis, aut nesciunt quos laudantium, vel consectetur magni, nam quas dolorum sed? Cum, minima.
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm text-gray-300">
          <li>Speak with Certified specialists in real time</li>
          <li>Easy appointment booking via mobile or web</li>
          <li>Private, secure, and confidential video calls</li>
          <li>Available 7 days a week, including evenings</li>
        </ul>
        <button className="bg-blue-500 px-5 py-2 rounded-md font-semibold">
          BOOK A Video Call
        </button>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6 w-full md:w-auto">
        <img className="w-full max-w-xs object-contain md:translate-x-11 md:translate-y-9" src={img} alt="" />
        <img className="w-full max-w-xs object-contain md:mt-20 hidden md:block" src={img2} alt="" />
      </div>
    </div>
  );
};

export default Online;
