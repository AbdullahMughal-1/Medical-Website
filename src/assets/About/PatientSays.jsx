import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

const PatientSays = () => {
  const testimonials = [
    {
      quote:
        'Lorem ipsum dolor sit amet consectetur adipiscing elit. Ut massa mi, Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula.',
      name: 'Kathryn Murphy',
      title: 'Medical Assistant',
    },
    {
      quote:
        'Lorem ipsum dolor sit amet consectetur adipiscing elit. Ut massa mi, Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula.',
      name: 'John Carter',
      title: 'Cardiology Specialist',
    },
    {
      quote:
        'Lorem ipsum dolor sit amet consectetur adipiscing elit. Ut massa mi, Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula.',
      name: 'Emily Stone',
      title: 'Pediatric Nurse',
    },
  ];

  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-60 py-32 bg-gray-300 text-blue-950">
      <div className="w-full md:w-1/2 mb-10 md:mb-0">
        <h3 className="text-sm font-semibold tracking-wide mb-2 uppercase">PATIENT SAYS</h3>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Happy Patients says</h2>
        <p className="text-sm md:text-base leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipiscing elit. Ut massa mi, Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula congue.
        </p>
      </div>

      <div className="w-full md:w-lg">
        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000 }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white p-6 rounded-3xl shadow-md">
                <p className="text-sm md:text-base mb-6 leading-relaxed">
                  {item.quote}
                </p>
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-600">{item.title}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default PatientSays;
