import React from 'react';

const PopularCity = () => {
    return (
        <div className='my-12 md:my-20'>
            <div className='text-center space-y-5'>
                <h1 className='text-xl md:text-4xl font-bold'>Popular cities on Meetup</h1>
                <p className='text-gray-500'>Looking for fun things to do near you? See what Meetup organizers are planning in cities around the country.</p>
            </div>
            <div className='grid grid-cols-2 md:grid-cols-5 gap-6 mt-10'>
                <div className='flex flex-col items-center gap-5'>
                    <img className='w-[205px] h-[205px] rounded-full object-cover' src="https://i.ibb.co/nqKFvDzs/download-6.jpg" alt="" />
                    <h2 className='text-xl font-bold text-gray-700'>Dhaka</h2>
                </div>
                <div className='flex flex-col items-center gap-5'>
                    <img className='w-[205px] h-[205px] rounded-full object-cover' src="https://i.ibb.co/KgbwdT1/download-5.jpg" alt="" />
                    <h2 className='text-xl font-bold text-gray-700'>Ragga Mati</h2>
                </div>
                <div className='flex flex-col items-center gap-5'>
                    <img className='w-[205px] h-[205px] rounded-full object-cover' src="https://i.ibb.co/pVZNww6/download-7.jpg" alt="" />
                    <h2 className='text-xl font-bold text-gray-700'>Cox's Bazar</h2>
                </div>
                <div className='flex flex-col items-center gap-5'>
                    <img className='w-[205px] h-[205px] rounded-full object-cover' src="https://i.ibb.co/fzHHTMRt/download-8.jpg" alt="" />
                    <h2 className='text-xl font-bold text-gray-700'>Barishal</h2>
                </div>
                <div className='flex flex-col items-center gap-5'>
                    <img className='w-[205px] h-[205px] rounded-full object-cover' src="https://i.ibb.co/YBFMtnty/b2d1ab5e-city-54645-17ea2458fc7.jpg" alt="" />
                    <h2 className='text-xl font-bold text-gray-700'>Sylhet</h2>
                </div>
            </div>
        </div>
    );
};

export default PopularCity;