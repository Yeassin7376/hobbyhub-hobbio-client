import React from 'react';
import { useNavigate } from 'react-router';

const SectionCard1 = () => {

    const navigate = useNavigate();

    return (
        <div className='my-12 md:my-20'>
            <div className='flex rounded-3xl bg-[#FFECEC]'>
                <div className='ml-14 py-14 space-y-4'>
                    <h1 className='text-3xl font-bold'>Turn your passion into a community</h1>
                    <p className='text-gray-600'>Start your own Meetup group and create events that inspire, connect, and grow your community. Whether it’s a hobby, a cause, or a professional network, you have the power to make it happen.</p>
                    <button onClick={()=> navigate('/createGroup')} className='btn btn-secondary text-xl'>Create Your Group</button>
                </div>
                <div>
                    <img src="/CreateGroupVisual.svg" alt="" />
                </div>
            </div>
        </div>
    );
};

export default SectionCard1;