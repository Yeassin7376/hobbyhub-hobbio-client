import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import toast from 'react-hot-toast';

const SignIn = () => {

    const {userSignIn, googleSignin} = use(AuthContext);

    const handleSignIn = (e) =>{
        e.preventDefault()
        const form = e.target;

        const email = form.email.value;
        const password = form.password.value;
        console.log(email, password);

        userSignIn(email, password)
            .then((result) => {
                console.log(result);
                alert('user signin successful')
            }).catch((err) => {
                console.log(err);
                
            });        
    }

    const handleGoogleSignin = () =>{
        googleSignin()
            .then((result) => {
                console.log(result);
                toast.success("Sign in Successful")
            }).catch((err) => {
                toast.error(err.code)
            });
    }

    return (
        <div className='min-h-screen flex items-center justify-center'>
            <div className="card bg-base-100 w-full max-w-sm mx-auto shrink-0 shadow-2xl">
            <div className="card-body">
            <h1 className="text-5xl font-bold my-2">Signin now!</h1>
                <form onSubmit={handleSignIn} className="fieldset">

                    {/* email */}
                <label className="label">Email</label>
                <input type="email" name='email' className="input" placeholder="Email" required/>

                    {/* password */}
                <label className="label">Password</label>
                <input type="password" name='password' className="input" placeholder="Password" required/>

                <div><a className="link link-hover">Forgot password?</a></div>
                <button type='submit' className="btn btn-neutral mt-4">Signin</button>
                <p className='mt-2 mb-3'>Don't have an account? Please <Link to='/signup' className='text-blue-500 underline'>Signup</Link></p>
                
                </form>
                {/* Google */}
                <button onClick={handleGoogleSignin} className="btn bg-white text-black border-[#e5e5e5]">
                <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                Login with Google
                </button>
            </div>
            </div>
        </div>
    );
};

export default SignIn;