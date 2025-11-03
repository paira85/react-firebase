import '../App.css';
import React, { useState } from "react";
import Auth from '../routes/Auth' 
import AppRouter from './Router';
import {authService} from '../firebase'
import { getAuth, onAuthStateChanged} from "firebase/auth";

console.log('authService' , authService)

function App() {
  const [init,setInit] = useState(false)
  const [isLoggedIn,setIsLoggedIn] = useState(false);
  const [userObj , setUserObj] = useState(null);

  const auth = getAuth()

  onAuthStateChanged(auth, (user) => {
  if (user) {
    const uid = user.uid;
    console.log(uid)
    setIsLoggedIn(true)
    // setUserObj(uid)
    setUserObj(user)
    // ...
  } else {
    // User is signed out
    // ...
    setIsLoggedIn(false)
  }

  setInit(true)
});

  return (
    <>
      {init ? 
        <AppRouter isLoggedIn={isLoggedIn} userObj={userObj}></AppRouter>
        :
        "회원정보 확인 중..."
      }
    </>
  );
} 

export default App;
