import React, { useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { AuthContext } from './AuthContext';
import { auth } from '../firebase/firebase.config';

const AuthProvider = ({children}) => {

    const [user, setUser] = useState('')
    const provider = new GoogleAuthProvider()

    const createUser = (email, password ) =>{
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const googleSignin = () =>{
        return signInWithPopup(auth, provider)
    }

    const userSignIn = (email, password) =>{
        return signInWithEmailAndPassword(auth, email, password)
    }

    const userSignOut = () =>{
        return signOut(auth)
    }

    const updateUser = (updateUserData) =>{
        return updateProfile(auth.currentUser, updateUserData)
    }

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser)

        })
        return () => {
            unsubscribe();
        }
    }, [])

    const authValues = {
        createUser,
        googleSignin,
        userSignIn,
        userSignOut,
        updateUser,
        user,
        setUser,

    }

    return (
        <AuthContext value={authValues}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;