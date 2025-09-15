import React from 'react';
import blogx1 from './blogx1.jpg';
import blogx2 from './blogx2.jpg';
import blogx3 from './blogx3.jpg';
import recent1 from './recent1.jpg';
import recent2 from './recent2.jpg';
import recent3 from './recent3.jpg';

const MedicalGallery11 = () => {
    const articles = [
        {
            title: 'The Role of Physical Therapy in Recovery',
            description:
                'Ride the iconic Route 66, conquer the Himalayas, explore Australia’s Great Ocean Road, cruise Italy’s Amalfi Coast, and experience the thrill of Patagonia’s open roads!',
            author: 'Admin',
            readTime: '04 Min Read',
            comments: '0 Comments',
            img: blogx1,
        },
        {
            title: 'The Power of Volunteers in Patient Recovery',
            description:
                'Volunteers bring emotional support and practical help to patients, making recovery more human and hopeful.',
            author: 'Admin',
            readTime: '03 Min Read',
            comments: '2 Comments',
            img: blogx2,
        },
        {
            title: 'Meet the Team: Interviews with Our Medical Professionals',
            description:
                'Get to know the experts behind our care — their stories, specialties, and dedication to healing.',
            author: 'Admin',
            readTime: '05 Min Read',
            comments: '1 Comment',
            img: blogx3,
        },
    ];

    const categories = [
        { name: 'Health & Wellness', count: 10 },
        { name: 'General Care', count: 8 },
        { name: 'Nutrition & Lifestyle', count: 5 },
        { name: 'Medical Education Tips', count: 3 },
        { name: 'Research', count: 2 },
    ];

    const recentPosts = [
        {
            date: 'May 12, 2023',
            title: 'A Day in the Life of a Hospital Nurse',
            img: recent1,
        },
        {
            date: 'May 11, 2023',
            title: 'Choosing the Right Doctor for You',
            img: recent2,
        },
        {
            date: 'May 10, 2023',
            title: 'Why Annual Health Screenings Are Essential',
            img: recent3,
        },
    ];

    return (
        <div className="px-6 md:px-20 py-12 bg-white text-blue-950">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                <div className="md:col-span-3 flex flex-col items-center gap-6">
                    {articles.map((article, index) => (
                        <div
                            key={index}
                            className="bg-blue-50 rounded-lg shadow-md overflow-hidden flex flex-col w-full max-w-xl"
                        >
                            <img
                                src={article.img}
                                alt={article.title}
                                className="w-full h-[160px] object-cover"
                            />
                            <div className="flex flex-col gap-2 text-sm text-gray-600 mt-3 font-semibold">
                                <div className="flex gap-4">
                                    <span>By {article.author}</span>
                                    <span>{article.readTime}</span>
                                    <span>{article.comments}</span>
                                </div>
                            </div>
                            <div className="p-4 flex flex-col justify-between h-full">
                                <div>
                                    <h3 className="text-lg font-bold mb-2">{article.title}</h3>
                                    <p className="text-sm leading-relaxed mb-4">{article.description}</p>
                                </div>
                            </div>
                            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-1 px-4 w-full">
                                Read More
                            </button>
                        </div>
                    ))}
                </div>

                <div className="space-y-8">
                    <div className="bg-gray-200 p-4 rounded-md shadow-sm">
                        <h4 className="text-lg font-semibold mb-3">Search</h4>
                        <input
                            type="text"
                            placeholder="Search articles..."
                            className="w-full px-3 py-2 rounded-md border"
                        />
                    </div>

                    <div className="bg-gray-200 p-4 rounded-md shadow-sm">
                        <h4 className="text-lg font-semibold mb-3">Categories</h4>
                        <ul className="space-y-2 text-sm">
                            {categories.map((cat, i) => (
                                <li key={i} className="flex justify-between hover:underline cursor-pointer">
                                    <span>{cat.name}</span>
                                    <span className="text-gray-500">({cat.count})</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-gray-200 p-4 rounded-md shadow-sm">
                        <h4 className="text-lg font-semibold mb-3">Recent Posts</h4>
                        <ul className="space-y-3 text-sm">
                            {recentPosts.map((post, i) => (
                                <li key={i} className="flex flex-col items-start">
                                    <img
                                        src={post.img}
                                        alt={post.title}
                                        className="w-full h-[100px] object-cover rounded-md mb-2"
                                    />
                                    <p className="text-gray-500 text-xs mb-1">{post.date}</p>
                                    <p className="hover:underline cursor-pointer">{post.title}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MedicalGallery11;
