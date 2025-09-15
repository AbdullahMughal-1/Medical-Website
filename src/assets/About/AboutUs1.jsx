import React from 'react';
import aboutimg from '../assets/About/aboutimg.jpg';

const AboutUs1 = () => {
    return (
        <div>
            <div className='flex justify-center items-center gap-20 mt-16 mb-14 flex-col md:flex-row'>
                <div className='flex'>
                    <img className='h-[450px] rounded-b-md rounded-tr-[200px]' src={aboutimg} alt="" />
                </div>
                <div className='max-w-lg space-y-5 text-justify px-8 py-7'>
                    <p className="text-blue-500 font-semibold">About US</p>
                    <h1 className='text-4xl font-semibold'>
                        Committed to Your Care Every Step of the Way
                    </h1>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur neque itaque nostrum vitae voluptatibus aliquam. Ea molestiae veniam consequuntur nam omnis officiis dolore quasi sunt?
                    </p>
                    <div>
                        <ul className='space-y-2 font-semibold'>
                            <li>Highly Qualified Specialists</li>
                            <li>Advanced Medical Equipment</li>
                            <li>Safe, Comfortable Enviroment</li>
                            <li>24/7 Emergency Services</li>
                            <li>Patient-Centered Approach</li>
                            <li>Affordable, Transparent Pricing</li>
                        </ul>
                    </div>
                    <button className='bg-lime-300 px-4 py-2 rounded-md'>
                        More About
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AboutUs1;
