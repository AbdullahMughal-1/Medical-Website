import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#0F172A] text-white px-6 md:px-60 pt-36 pb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Meditics</h2>
          <p className="text-sm text-gray-400">
            It is a long established fact that a reader will be distracted the read readable content of a page when looking at layout.
          </p>
          <div className="flex items-center bg-white rounded overflow-hidden">
            <input
              type="email"
              placeholder="Your Email Address"
              className="px-4 py-2 w-full text-black focus:outline-none"
            />
            <button className="bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition">
              Subscribe
            </button>
          </div>
          <div className="flex space-x-4 mt-2"></div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>General Health Check Ups</li>
            <li>Stress & Lifestyle Counseling</li>
            <li>Vaccinations & Immunizations</li>
            <li>Referral to Specialists</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Company</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>Home</li>
            <li>About Us</li>
            <li>Services</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>102/B Street, New Elephant Road, Sandigo, USA</li>
            <li>info@example.com</li>
            <li>+208-6665-1012</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">
        <p>© Meditics 2023. All Rights Reserved.</p>
        <div className="flex space-x-4"></div>
        <div className="flex space-x-4">
          <span>Terms of Use</span>
          <span>Privacy</span>
          <span>Environmental Policy</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
