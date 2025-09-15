import React from 'react';
import whyImage from './why.jpg';

const WhyChooseUs = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-48 py-12 bg-gradient-to-r from-blue-950 to-blue-900 text-white">
      <div className="w-full md:w-1/2 mb-10 md:mb-0">
        <img src={whyImage} alt="Care Image" className="rounded-md" />
      </div>

      <div className="w-full md:w-1/2">
        <h3 className="text-sm font-semibold tracking-wide mb-2 uppercase text-blue-300">Why Choose Us</h3>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Where Compassion Meets Excellence
        </h2>
        <p className="text-sm md:text-base mb-6 leading-relaxed">
          That’s why we are committed to delivering world-class medical services with compassion, innovation and integrity — putting heart and comfort first.
        </p>
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-semibold mb-1">1. Personalized Patient Care</h4>
            <p className="text-sm md:text-base">
              Our team includes highly trained nurses, doctors, and specialists, each dedicated to providing the best possible care.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-1">2. World-Class Medical Experts</h4>
            <p className="text-sm md:text-base">
              Our team includes highly trained nurses, doctors, and specialists, each dedicated to providing the best possible care.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-1">3. World-Class Medical Experts</h4>
            <p className="text-sm md:text-base">
              Our team includes highly trained nurses, doctors, and specialists, each dedicated to providing the best possible care.
            </p>
          </div>
        </div>
        <button className="mt-8 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded">
          APPOINTMENT NOW
        </button>
      </div>
    </div>
  );
};

export default WhyChooseUs;
