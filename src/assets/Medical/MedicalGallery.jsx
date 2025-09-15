import React from 'react';
import case1 from './case1.jpg';
import case2 from './case2.jpg';
import case3 from './case3.jpg';
import case4 from './case4.jpg';
import case5 from './case5.jpg';
import case6 from './case6.jpg';
import case7 from './case7.jpg';
import case8 from './case8.jpg';
import case9 from './case9.jpg';

const MedicalGallery = () => {
  const items = [
    {
      title: 'Gynecology Project',
      description: 'Empowering women’s health through expert care and research.',
      img: case1,
    },
    {
      title: 'Neurology Insights',
      description: 'Advanced diagnostics for brain and nerve health.',
      img: case2,
    },
    {
      title: 'Surgical Excellence',
      description: 'Precision and safety in every procedure.',
      img: case3,
    },
    {
      title: 'Radiology & Imaging',
      description: 'High-resolution diagnostics for accurate treatment.',
      img: case4,
    },
    {
      title: 'Patient Care',
      description: 'Compassionate support throughout your journey.',
      img: case5,
    },
    {
      title: 'Medical Research',
      description: 'Innovating tomorrow’s healthcare solutions.',
      img: case6,
    },
    {
      title: 'Clinical Consultation',
      description: 'Expert advice tailored to your needs.',
      img: case7,
    },
    {
      title: 'Laboratory Analysis',
      description: 'Detailed testing for confident diagnosis.',
      img: case8,
    },
    {
      title: 'Laboratory Analysis',
      description: 'Detailed testing for confident diagnosis.',
      img: case9,
    },
  ];

  return (
    <div className="px-6 md:px-36 py-12 bg-white">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {items.map((item, index) => (
          <div
            key={index}
            className="relative group w-full h-[160px] md:h-[180px] overflow-hidden rounded-md shadow-md"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-blue-900 text-white text-center opacity-0 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-4">
              <div>
                <h3 className="text-sm md:text-base font-semibold mb-2">{item.title}</h3>
                <p className="text-xs md:text-sm">{item.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicalGallery;
