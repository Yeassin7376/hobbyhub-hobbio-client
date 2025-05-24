import React, { use } from 'react';
import { getRandomItems } from '../utilitys/Method';
import { useNavigate } from 'react-router';


    const groupPromise = fetch('https://b11a10-hobbyhub-server.vercel.app/groups').then(res => res.json())

const Featured = () => {

    const groups = use(groupPromise);
    console.log(groups);

    const sixRandomGroups = getRandomItems(groups, 6)
    console.log(sixRandomGroups);
    
    const navigate = useNavigate()
    

    return (
        <div className='my-12 md:my-20'>
           <h2 className='text-3xl font-bold text-gray-500 my-7'>Featured Groups</h2>
           <div className='p-10 grid grid-cols-2 gap-6'>
            {
                sixRandomGroups.map(group => <div className="card card-side bg-base-100 shadow-sm">
                    <figure>
                      <img
                        className='w-[350px] h-[200px]'
                        src={group.image}
                        alt="Movie" />
                    </figure>
                    <div className="card-body">
                      <h2 className="card-title text-2xl font-semibold">{group.groupName}</h2>
                      <p className='md:text-xl text-gray-400'>{group.description}</p>
                      <p className="text-gray-500">Hobby : <span className="py-1 px-3 rounded-xl bg-red-400">{group.category}</span></p>
                      <div className="card-actions justify-end">
                      <button onClick={()=> navigate(`/group/${group._id}`)} className="btn t">details</button>
                      </div>
                    </div>
                  </div>)
            }
           </div>
           <div className='flex justify-center'>
             <button onClick={()=> navigate('/groups')} className='btn rounded-4xl text-gray-600'>See All Groups</button>
            </div>
        </div>
    );
};

export default Featured;