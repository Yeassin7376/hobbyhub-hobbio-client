import React from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { AuthContext } from './AuthContext';
import { auth } from '../firebase/firebase.config';

const AuthProvider = ({children}) => {

    const createUser = (email, password ) =>{
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const userSignIn = (email, password) =>{
        return signInWithEmailAndPassword(auth, email, password)
    }

    const authValues = {
        createUser,
        userSignIn
    }

    return (
        <AuthContext value={authValues}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;