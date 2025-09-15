import React from 'react';
import service1 from './service1.jpg';
import service2 from './service2.jpg';
import service3 from './service3.jpg';
import service4 from './service4.jpg';
import service5 from './service5.jpg';
import service6 from './service6.jpg';

const DiagnosticGrid = () => {
  const diagnostics = [
    {
      title: 'Clinical Pathology',
      description: 'Clinical pathology involves the analysis of blood, urine, and tissues.',
      img: service1,
    },
    {
      title: 'Histopathology',
      description: 'Histopathology examines tissue samples under a microscope to detect disease.',
      img: service2,
    },
    {
      title: 'Biochemistry',
      description: 'Biochemistry tests measure chemical in blood and body fluids, helping diagnose.',
      img: service3,
    },
    {
      title: 'Hematology (Blood Tests)',
      description: 'Hematology tests analyze blood for red/white cells, platelets, and hemoglobin levels.',
      img: service4,
    },
    {
      title: 'Urine & Stool Analysis',
      description: 'Urine and stool tests detect infections, digestive issues, kidney problems.',
      img: service5,
    },
    {
      title: 'Hemoglobin (Hb)',
      description: 'Hemoglobin tests measure the oxygen-carrying capacity of blood.',
      img: service6,
    },
  ];

  return (
    <>
      <div className="px-6 md:px-20 py-12 bg-white text-blue-950">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {diagnostics.map((item, index) => (
            <div key={index} className="bg-blue-50 rounded-lg shadow-sm overflow-hidden w-full max-w-md">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-auto rounded-t-md"
              />
              <div className="p-4 text-center">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-sm md:text-base leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
        `}
      </style>

      <div className="overflow-hidden bg-green-400 py-7">
        <div
          className="whitespace-nowrap text-blue-900 font-semibold text-lg"
          style={{
            animation: 'marquee 20s linear infinite',
          }}
        >
          ORTHOPEDICS + NEUROLOGY + ORTHOPEDICS + DERMATOLOGY + DERMATOLOGY + ORTHOPEDICS + NEUROLOGY +
          ORTHOPEDICS + NEUROLOGY + ORTHOPEDICS + DERMATOLOGY + DERMATOLOGY + ORTHOPEDICS + NEUROLOGY +
        </div>
      </div>
    </>
  );
};

export default DiagnosticGrid;
