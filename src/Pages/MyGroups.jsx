import React, { use, useEffect, useState } from 'react';
import { FaRegEdit } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';
import { AuthContext } from '../Context/AuthContext';
import { Link, useNavigate } from 'react-router';


const MyGroups = () => {

    const {user} = use(AuthContext)
    const [groups, setGroups] = useState([])
    // console.log(user.email);

       const navigate = useNavigate();

    useEffect(()=>{
        fetch(`https://b11a10-hobbyhub-server.vercel.app/groups/${user.email}`)
            .then(res => res.json())
            .then(data => {
                // console.log(data);
                setGroups(data)
            })
    }, [user.email])
    
    return (
        <div>

            <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>Name</th>
        <th>Hobby</th>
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
                            <div className="text-sm opacity-50">{group.description}</div>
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
                        <button onClick={()=>{ navigate(`/updateGroup/${group._id}`)}} className="btn btn-ghost btn-xs"><FaRegEdit size={20} /></button>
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