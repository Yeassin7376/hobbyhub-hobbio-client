import React, { useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { AuthContext } from './AuthContext';
import { auth } from '../firebase/firebase.config';

const AuthProvider = ({children}) => {

    const [user, setUser] = useState('')
    const [loading, setLoading] = useState(true)

    const provider = new GoogleAuthProvider()

    const createUser = (email, password ) =>{
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const googleSignin = () =>{
        setLoading(true)
        return signInWithPopup(auth, provider)
    }

    const userSignIn = (email, password) =>{
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    const userSignOut = () =>{
        setLoading(true)
        return signOut(auth)
    }

    const updateUser = (updateUserData) =>{
        setLoading(true)
        return updateProfile(auth.currentUser, updateUserData)
    }

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser)
            setLoading(false)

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
        loading
    }

    return (
        <AuthContext value={authValues}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;