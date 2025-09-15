import React from 'react'
import doctorImage from '../assets/doctor.jpg'

const About = () => {
    return (
        <div className='flex justify-center items-center py-6 text-xl flex-col md:flex-row gap-20 mt-14 mb-16 px-10'>

            <div className='bg-blue-950 text-white text-center space-y-6 rounded-xl item'>
                <p className='mt-7'>Time For Meet</p>
                <hr />
                <p>Monday- Friday <br />
                    9:00 PM - 5:00 PM</p>
                <hr />
                <p>Saturday- Sunday <br />
                    9:00 PM - 5:00 PM</p>

                <p className='bg-blue-600 rounded-b-xl px-28 py-6'>For Emergency Care <br />
                    0000-0000-0000</p>
            </div>

            <div className='space-y-5'>
                <img src={doctorImage} alt="Doctor" className="w-80 rounded-xl" />
                <p className='bg-none border-2 text-blue-500 border-blue-500 rounded-full text-center w-28'>About Me</p>
                <h1 className='text-4xl font-semibold'>
                    My Journey in Medicine
                </h1>
                <p className='max-w-md text-sm'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos sapiente ad perferendis accusantium minima dicta quos, dolore similique dolores repellat enim recusandae accusamus incidunt reiciendis quidem autem eveniet? Ullam, dolorum!
                    <br /><br />
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae asperiores ullam amet. Voluptatibus esse est, optio in eius fugit ducimus.
                </p>

                <p className='text-sm'>
                    <span className='text-sm font-semibold'>Doctor's Motto or Belief:</span> Heling begins with listening
                </p>

                <div className="flex gap-4 flex-wrap cursor-pointer">
                    <button className="bg-blue-500 text-white px-4 py-2 rounded-full font-semibold">Send Message</button>
                    <button className="border border-blue-500 px-4 py-2 rounded-full font-semibold">Video Call</button>
                </div>
            </div>

        </div>
    )
}

export default About
