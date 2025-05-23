import React, { useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { AuthContext } from './AuthContext';
import { auth } from '../firebase/firebase.config';

const AuthProvider = ({children}) => {

    const [user, setUser] = useState('')

    const createUser = (email, password ) =>{
        return createUserWithEmailAndPassword(auth, email, password)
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