import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import doc2 from '../src/assets/doc2.png';

const Testimonial = () => {
  return (
    <section className="bg-gray-100 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10 px-4 md:px-20">
          <div>
            <span className="text-blue-500 font-medium border-2 border-blue-500 rounded-full px-3 py-1 ml-4">
              Client's Testimonials
            </span>
            <h2 className="text-3xl font-semibold mt-2 ml-4">
              Clients Feedbacks
            </h2>
          </div>
        </div>

        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {[1, 2, 3, 4].map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-gray-100 rounded-xl shadow-md p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 bg-gray-300 rounded-full">
                    <img className="object-fill" src={doc2} alt="" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Kathryn Murphy</h3>
                    <h4 className="text-sm text-gray-500">Medical Assistant</h4>
                  </div>
                </div>
                <div className="flex gap-1 text-yellow-500"></div>
                <p className="text-sm text-gray-600">
                  Consectetur adipiscing elit. Integer nunc viverra laoreet est the is porta pretium metus aliquam eget maecenas porta is nunc viverra Aenean pulvinar maximus leo
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonial;
