import React, { useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { AuthContext } from './AuthContext';
import { auth } from '../firebase/firebase.config';

const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null)

    const createUser = (email, password ) =>{
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const userSignIn = (email, password) =>{
        return signInWithEmailAndPassword(auth, email, password)
    }

    const userSignOut = () =>{
        return signOut(auth)
    }

    useEffect(()=>{
        onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser)

        })
    }, [])

    const authValues = {
        createUser,
        userSignIn,
        userSignOut,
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