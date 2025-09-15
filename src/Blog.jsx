import React from "react";
import blog1 from '../assets/blog1.jpg';
import blog2 from '../assets/blog2.jpg';
import blog3 from '../assets/blog3.jpg';

const Blog = () => {
    return (
        <div className="bg-white pb-24">
            <div className="flex flex-col justify-center items-center py-6 space-y-4">
                <span className="bg-none border-2 border-blue-500 text-blue-500 rounded-full px-4">
                    Doctors's Blog
                </span>
                <h1 className="text-5xl font-semibold">Your Health, My Words</h1>
            </div>
            <br />
            <div className="flex justify-center items-center gap-16 flex-wrap">
                <div className="w-96 bg-gray-100 rounded-xl space-y-5 text-center">
                    <img className="rounded-xl" src={blog1} alt="" />
                    <h1 className="text-xl px-6 font-semibold">The Medical Minute Quick Tips for Better Living</h1>
                    <a
                        href="#"
                        className="inline-block bg-blue-950 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-800 transition"
                    >
                        Read More
                    </a>
                </div>

                <div className="w-96 bg-gray-100 rounded-xl space-y-5 text-center">
                    <img className="rounded-xl" src={blog2} alt="" />
                    <h1 className="text-xl px-6 font-semibold">Healthy Habits for Busy Professionals</h1>
                    <a
                        href="#"
                        className="inline-block bg-blue-950 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-800 transition"
                    >
                        Read More
                    </a>
                </div>

                <div className="w-96 bg-gray-100 rounded-xl space-y-5 text-center">
                    <img className="rounded-xl h-56 w-96" src={blog3} alt="" />
                    <h1 className="text-xl px-6 font-semibold">Ask the Doctor Real Answers, Real Care</h1>
                    <a
                        href="#"
                        className="inline-block bg-blue-950 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-800 transition"
                    >
                        Read More
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Blog;
