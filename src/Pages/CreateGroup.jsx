import React, { use, } from "react";
import { AuthContext } from "../Context/AuthContext";
import toast from "react-hot-toast";
import Loading from "../Components/Loading";

const CreateGroup = () => {

    const { user } = use(AuthContext);


    const handleCreateGroup = (e) =>{
        e.preventDefault();

        const form = e.target;
        const formData =new FormData(form);
        const groupData = Object.fromEntries(formData.entries())
        console.log(groupData);
        

        fetch('https://b11a10-hobbyhub-server.vercel.app/groups', {
            method:"POST",
            headers:{
                "content-type":"application/json"
            },
            body: JSON.stringify(groupData)
        })
            .then(res => res.json())
            .then(data =>{
                if (data.insertedId) {
                    toast.success("group created successful")
                    form.reset()
                }
                console.log(data);
                
            })
        
    }

    if (!user) {
        return <Loading></Loading>
    }

  return (
    <div className="p-4">
        <div>
            <h1 className="text-6xl text-center my-5">Create Group</h1>
        </div>

      <form onSubmit={handleCreateGroup}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                <label className="label">User Name</label>
                <input type="text" name="userName" value={user?.displayName || null} className="input w-full" placeholder="User Name" readOnly/>
            </fieldset>
            
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                <label className="label">User Email</label>
                <input type="text" name="userEmail" value={user?.email || null} className="input w-full" placeholder="User Email" readOnly/>
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                <label className="label">Group Name</label>
                <input type="text" name="groupName" className="input w-full" placeholder="Group Name" />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                <label className="label">Hobby Category</label>
                <select defaultValue="" name="category" className="select w-full">
                    <option value="" disabled={true}>Pick Category</option>
                    <option>Drawing & Painting</option>
                    <option>Photography</option>
                    <option>Video Gaming</option>
                    <option>Fishing</option>
                    <option>Running</option>
                    <option>Cooking</option>
                    <option>Reading</option>
                    <option>Writing </option>
                    </select>
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                <label className="label">Description</label>
                <input type="text" name="description" className="input w-full" placeholder="Description" />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                <label className="label">Meeting Location</label>
                <input type="text" name="meetingLocation" className="input w-full" placeholder="Meeting Location" />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                <label className="label">Max Members</label>
                <input type="text" name="maxMembers" className="input w-full" placeholder="Max Members" />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                <label className="label">Start Date</label>
                <input type="date" name="date" className="input w-full" />
            </fieldset>
            
           
        </div>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4 mt-6">
                <label className="label">Image URL</label>
                <input type="text" name="image" className="input w-full" placeholder="Image URL" />
            </fieldset>
        <input type="submit" className="btn w-full my-6" value="Create" />
      </form>
    </div>
  );
};

export default CreateGroup;
