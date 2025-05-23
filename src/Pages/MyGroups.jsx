import React, { use, useEffect, useState } from 'react';
import { FaRegEdit } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../Context/AuthContext';


const MyGroups = () => {

    const {user} = use(AuthContext)
    const [groups, setGroups] = useState([])
console.log(user.email);

    useEffect(()=>{
        fetch(`http://localhost:3000/groups/${user.email}`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setGroups(data)
            })
    }, [user.email])


    // const groups = useLoaderData();
    // console.log(groups);
    

    return (
        <div>

            <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>Name</th>
        <th>Category</th>
        <th>Meeting Location</th>
        <th>Max Members</th>
        <th>Date </th>
        <th>Edit</th>
        <th>delete</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
        {
            groups.map(group => 
                <tr key={group._id}>
                    <td>
                        <div className="flex items-center gap-3">
                        <div className="avatar">
                            <div className="mask mask-squircle h-12 w-12">
                            <img
                                src={group.image}
                                alt="Avatar Tailwind CSS Component" />
                            </div>
                        </div>
                        <div>
                            <div className="font-bold">{group.groupName}</div>
                            <div className="text-sm opacity-50">United States</div>
                        </div>
                        </div>
                    </td>
                    <td>
                        <span className="badge badge-ghost badge-sm">{group.category}</span>
                    </td>
                    <td>{group.meetingLocation}</td>
                    <td>{group.maxMembers}</td>
                    <td>{group.date}</td>
                    <th>
                        <button className="btn btn-ghost btn-xs"><FaRegEdit size={20} /></button>
                    </th>
                    <th>
                        <button className="btn btn-ghost btn-xs"><MdDelete size={20} /></button>
                    </th>
                </tr>)
        }
     
    </tbody>
  </table>
</div>

        </div>
    );
};

export default MyGroups;