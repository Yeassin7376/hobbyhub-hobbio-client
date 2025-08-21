import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Context/AuthContext";

const Navbar = () => {
  const { user, userSignOut } = use(AuthContext);
  // console.log(user);

  const handleSignOut = () => {
    userSignOut()
      .then((result) => {
        console.log(result);
        alert("user logged out");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/groups">All Groups</NavLink>
      </li>
      <li>
        <NavLink to="/createGroup">Create Group</NavLink>
      </li>
      {user?.email && (
        <li>
          <NavLink to="/myGroups">My Groups</NavLink>
        </li>
      )}
    </>
  );

  return (
    <div className="flex items-center min-h-14 w-11/12 mx-auto">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost p-0 lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 shadow"
          >
            {links}
          </ul>
        </div>
        <Link to='/' className="btn btn-ghost text-xl p-0 rounded-full"><img className="w-10 md:w-16 h-10 md:h-16 rounded-full" src="https://i.ibb.co/mVvzm9BW/Chat-GPT-Image-May-21-2025-10-36-34-PM.png" alt="" /></Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-xl ">{links}</ul>
      </div>
      <div className="navbar-end space-y-2">
        {user && (
          <img
            className="w-10 h-10 md:w-14 md:h-14 rounded-full"
            title={user.displayName}
            src={user.photoURL}
            alt=""
          />
        )}

        {user ? (
          <button onClick={handleSignOut} className="btn">
            Logout
          </button>
        ) : (
          <Link to="/signin" className="btn">
            Signin
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
