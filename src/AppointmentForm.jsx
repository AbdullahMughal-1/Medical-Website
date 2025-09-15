import React from 'react';
import imgs from '../assets/images.jpg';

const AppointmentForm = () => {
    return (
        <div className="flex flex-col md:flex-row gap-6 p-6 bg-gray-300 shadow-md rounded-lg">
            <div className="md:w-1/2 w-full h-96 bg-white rounded-xl">
                <img className='w-full h-full object-cover rounded-xl' src={imgs} alt="ggg" />
            </div>

            <form className="md:w-1/2 w-full space-y-4">
                <h2 className="text-xl font-semibold text-gray-800">Apply for Appointment</h2>

                <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    type="tel"
                    placeholder="Your Number"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    type="text"
                    placeholder="Date of Birth (dd/mm/yyyy)"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <select className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Select Doctor</option>
                </select>

                <select className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Select Treatment</option>
                </select>

                <label className="flex items-center space-x-2 text-sm text-gray-700">
                    <input type="checkbox" className="accent-blue-500" />
                    <span>I agree to terms and conditions</span>
                </label>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                >
                    Appointment Now
                </button>
            </form>
        </div>
    );
};

export default AppointmentForm;
