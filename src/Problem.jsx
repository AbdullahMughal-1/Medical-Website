import React from 'react'

const Problem = () => {
    return (
        <div className='bg-blue-950 min-h-80 flex items-center justify-center'>
            <div className='px-10'>
                <div className='mb-5'>
                    <span className='bg-none border-2 border-lime-300 text-lime-300 p-2 rounded-full'>
                        DO You Need Emergency Care
                    </span>
                    <h1 className='text-white text-4xl font-extrabold mt-8'>
                        DO You Have a Health Problem
                    </h1>
                </div>
                <button className='text-white bg-blue-500 mt-10 px-6 h-10 rounded-xl'>
                    I Need HELP
                </button>
            </div>
        </div>
    )
}

export default Problem
