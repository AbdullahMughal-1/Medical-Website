import React from 'react';
import callImage from '../assets/About/call.png';

const OnlineConsultation = () => {
    return (
        <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-60 py-12 bg-white text-blue-950 my-12">
            <div className="w-full md:w-1/2">
                <h3 className="text-sm font-semibold tracking-wide mb-2 uppercase">Your Health, Your Convenience</h3>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Consult Your Doctor Online — Anytime, Anywhere
                </h2>
                <p className="text-sm md:text-base mb-6 leading-relaxed">
                    Say goodbye to long queues and unnecessary travel! With our secure video consultation service, you can talk to experienced doctors from the comfort of your home.
                </p>
                <ul className="space-y-3 mb-8 text-sm md:text-base list-disc list-inside">
                    <li>Speak with certified specialists in real time</li>
                    <li>Easy appointment booking via mobile or web</li>
                    <li>Private, secure, and confidential video calls</li>
                    <li>Available 7 days a week, including evenings</li>
                </ul>
                <div className="flex flex-wrap gap-4">
                    <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded">
                        Book a Video GP
                    </button>
                    <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded">
                        See Available Doctors
                    </button>
                </div>
            </div>

            <div className="mt-8 bg-blue-950 rounded-t-full rounded-br-full">
                <img src={callImage} alt="Doctor Consultation" className="w-full md:w-[500px]" />
            </div>
        </div>
    );
};

export default OnlineConsultation;
