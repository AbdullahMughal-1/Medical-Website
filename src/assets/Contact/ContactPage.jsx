import React from 'react';
import mapImage from './map1.jpg';

const ContactPage = () => {
    return (
        <div className="px-6 md:px-20 lg:px-60 py-12 bg-white text-blue-950 space-y-12 mb-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-100 p-6 rounded-md shadow-sm text-center">
                    <h4 className="text-lg font-semibold mb-2">Address</h4>
                    <p className="text-sm">House #25, Street Number #10</p>
                    <p className="text-sm">Brasilia 70000-000, Brazil</p>
                </div>
                <div className="bg-gray-100 p-6 rounded-md shadow-sm text-center">
                    <h4 className="text-lg font-semibold mb-2">Email</h4>
                    <p className="text-sm">info@mywp.com</p>
                    <p className="text-sm">info@mywp.com</p>
                </div>
                <div className="bg-gray-100 p-6 rounded-md shadow-sm text-center">
                    <h4 className="text-lg font-semibold mb-2">Phone</h4>
                    <p className="text-sm">+0986 667 01 23</p>
                    <p className="text-sm">+0986 667 01 23</p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row min-h-[500px] rounded-md shadow-md overflow-hidden">
                <div className="flex-1">
                    <img
                        src={mapImage}
                        alt="Map"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="flex-1 bg-blue-950 p-6 text-white">
                    <h3 className="text-xl font-bold mb-6">Let’s talk...</h3>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Your Name*</label>
                            <input
                                type="text"
                                placeholder="Full Name"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Your Email*</label>
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Subject</label>
                            <input
                                type="text"
                                placeholder="Subject"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Message</label>
                            <textarea
                                rows="4"
                                placeholder="Message"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            className="bg-blue-500 hover:bg-blue-600 text-white w-full font-semibold py-2 px-6 rounded-md"
                        >
                            Submit Now
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
