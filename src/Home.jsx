import React from 'react';
import doctorImage from '../assets/imgs.png';

const Home = () => {
  return (
    <div className='bg-[#041C33] text-white px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-10'>
      <div className="max-w-xl space-y-6">
        <p className="border-2 border-lime-200 rounded-full w-24 text-center text-sm">
          HI I AM
        </p>
        <h1 className="text-4xl md:text-6xl font-semibold">
          Meet Dr. Tushar Raja — Your Trusted Healthcare Partner
        </h1>
        <p className="text-sm md:text-base text-gray-200">
          Dr. Tushar is highly experienced and compassionate. Specializations include General Physician, Cardiologist, and Dermatologist.
        </p>
        <div className="flex gap-4 flex-wrap">
          <button className="bg-lime-200 text-black px-4 py-2 rounded-full font-semibold">
            BOOK APPOINTMENT
          </button>
          <button className="border border-white px-4 py-2 rounded-full font-semibold">
            VIEW SCHEDULE
          </button>
        </div>
      </div>

      <div>
        <img
          src={doctorImage}
          alt="Dr. Tushar Raja"
          className="w-[400px] object-contain"
        />
      </div>
    </div>
  );
};

export default Home;
