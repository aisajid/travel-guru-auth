
import { useEffect, useState } from 'react';
import app from '../firebase/firebase';
import AuthContext from './AuthContext';
import { createUserWithEmailAndPassword, FacebookAuthProvider, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";


const auth = getAuth(app);

const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const googleProvider = new GoogleAuthProvider();
    const providerFacebook = new FacebookAuthProvider();


    const singInWithGoogle = () =>{
        return signInWithPopup(auth, googleProvider);
    }
    const singInWithFacebook = () =>{
        return signInWithPopup(auth, providerFacebook);
    }
    
    


    const signInUser =(email, password) =>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const logInUser = (email, password) =>{
         setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    }

    const updateProfileDuringRegister =(name)=>{
       return updateProfile(auth.currentUser,{
            displayName: name,});
    }
    const logOutUser =() =>{
         setLoading(true);
        return signOut(auth);
    }

    useEffect(()=>{
       const unSubscribe = onAuthStateChanged(auth, currentUser =>{
            setUser(currentUser);
             setLoading(false);
            console.log("User Login Information", currentUser);
        })
        return (()=>{
            unSubscribe(null);
        })
    }, [])

    
    const authInfo ={
        user,
        loading,
        signInUser,
        logInUser,
        logOutUser,
        updateProfileDuringRegister,
        singInWithGoogle,
        singInWithFacebook,
    }

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;