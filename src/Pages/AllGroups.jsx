import React from "react";
import { useLoaderData, useNavigate } from "react-router";

const AllGroups = () => {
  const groups = useLoaderData();
  console.log(groups);

  const navigate = useNavigate();

  return (
    <div className="my-12 md:my-16">
      <h1 className="text-center mb-8 text-2xl md:text-4xl font-bold">All Groups</h1>
      <div>
        <div className="overflow-x-auto border border-gray-200 rounded-3xl p-5">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>Name</th>
                <th>Hobby</th>
                <th>Date</th>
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
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{group.groupName}</div>
                      <div className="text-sm opacity-50">{group.meetingLocation}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge badge-ghost badge-sm">
                    {group.category}
                  </span>
                </td>
                <td>{group.date}</td>
                <th>
                  <button onClick={()=> navigate(`/group/${group._id}`)} className="btn btn-ghost btn-xs">See more</button>
                </th>
              </tr>
                )
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllGroups;
