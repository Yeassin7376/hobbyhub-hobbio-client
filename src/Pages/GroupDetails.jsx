import React from "react";
import { useLoaderData, } from "react-router";

const GroupDetails = () => {
  const { _id, groupName, category, description, meetingLocation, maxMembers, date, image } = useLoaderData()
  

  return (
    <div className="md:w-11/12 mx-auto my-10 md:my-20">

        <div className="card lg:card-side bg-base-100 shadow-sm">
            <figure>
                <img
                src={image}
                alt="Album" />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-3xl md:text-4xl font-bold">{groupName}</h2>
                <p className="text-xl font-bold text-gray-400">{description}</p>
                <p className="text-gray-500">Hobby : <span className="py-1 px-3 rounded-xl bg-amber-100">{category}</span></p>

                <p className="text-xl font-semibold text-gray-800">Location : <span className="text-amber-500">{meetingLocation}</span></p>
                <p className="text-gray-600">Max Member : {maxMembers}</p>
                <p className=" font-medium text-gray-600 ">Start Date : <span className="py-1 px-3 rounded-xl bg-green-300">{date}</span></p>



                <div className="card-actions justify-end">
                <button className="btn btn-primary">Join Group</button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default GroupDetails;
