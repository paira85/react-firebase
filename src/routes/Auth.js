import React, { useState } from "react";
import { getAuth, createUserWithEmailAndPassword  , signInWithEmailAndPassword , GoogleAuthProvider , signInWithPopup , GithubAuthProvider } from "firebase/auth";

const Auth = () =>{
    const [email,setEmail] = useState();
    const [password,setPassword] = useState();
    const [newAccount,setNewAccount] = useState(true)
    
    const [error,setError] = useState('')
    const auth = getAuth()

    const onChange = (e) =>{
        console.log(e.target.value)   

        // let name = e.target.name;
        const {name ,value}  = e.target
        if(name === "email"){
            setEmail(value)
        }else{
            setPassword(value)
        }
    }

    const onSubmit = (e) =>{
        e.preventDefault();
        if (newAccount){
            //회원가입
            createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Signed up 
                const user = userCredential.user;
                console.log(user)
                // ...
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorMessage)
                setError(errorMessage)
                // ..
            });
        }else{
            signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                console.log(user)
                // ...
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorMessage)
                setError(errorMessage)
            });

        }
    }

    let toggleAccount = () => {
        setNewAccount(prev => !prev)
    }

    const  onSocialClick = (e) => {
        // const {target:{name}} = e 
        let {name , value} = e.target
        
        if(name === "google"){
            
            const provider = new GoogleAuthProvider();

            signInWithPopup(auth, provider)
            .then((result) => {
                // This gives you a Google Access Token. You can use it to access the Google API.
                const credential = GoogleAuthProvider.credentialFromResult(result);
                const token = credential.accessToken;
                const user = result.user;
                console.log('token ' , token)
                console.log('user ' , user)
                // ...
            }).catch((error) => {
                // Handle Errors here.
                const errorCode = error.code;
                const errorMessage = error.message;
                const email = error.customData.email;
                const credential = GoogleAuthProvider.credentialFromError(error);
                console.log(errorCode)
                console.log(errorMessage)
                console.log(email)
                console.log(credential)
                setError(errorMessage)
                // ...
            });
        } else if(name === "github"){
            const provider = new GithubAuthProvider();

            signInWithPopup(auth, provider)
            .then((result) => {
                const credential = GithubAuthProvider.credentialFromResult(result);
                const token = credential.accessToken;
                const user = result.user;
                
                console.log('token ' , token)
                console.log('user ' , user)
                // ...
            }).catch((error) => {
                // Handle Errors here.
                const errorCode = error.code;
                const errorMessage = error.message;
                const email = error.customData.email;
                const credential = GithubAuthProvider.credentialFromError(error);
                console.log(errorCode)
                console.log(errorMessage)
                console.log(email)
                console.log(credential)
                setError(errorMessage)
                // ...
            });
        }
    }
    return(
        <div>
            <form onSubmit={onSubmit}>
                <input type="email" name="email" placeholder="Email" required value={email}
                    onChange={onChange}/>
                <input type="password" name="password" placeholder="Password" required value={password}
                    onChange={onChange}/>
                <button>{newAccount ? "Create Account" : "Log in"}</button>
                {error}
            </form>

            <div onClick={toggleAccount}>
                {newAccount ? "Log in" : "Create Account"}
            </div>
            <br/>
            <button name="google" onClick={onSocialClick}>구글로 로그인</button>
            <button name="github" onClick={onSocialClick}>Github 로그인</button>
        </div>
        
    )
}

export default Auth;