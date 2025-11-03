import React, { useEffect, useState } from "react";
import {Link} from 'react-router-dom'
import { getAuth, signOut , updateProfile  } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import profile from '../profile_icon.svg'
import { getStorage, ref, uploadBytes , getDownloadURL } from "firebase/storage";

import { db } from "../firebase";
import { collection,  getDocs ,  query, where, onSnapshot,orderBy , limit} from "firebase/firestore"; 
import Post from "../components/Post";

const Profile = () =>{
    const auth = getAuth();
    const user = auth.currentUser;
    const navigate = useNavigate()    
    //버키  업로드
    const storage = getStorage();
    const [profileImg,setProfileImg] = useState(profile)

    const [posts, setPosts] = useState([])
    const onLogoutClick = () =>{
        signOut(auth).then(() => {
            // Sign-out successful.
            alert('로그아웃 되었습니다.')
            navigate("/")
        }).catch((error) => {
            // An error happened.
            console.log(error)
        });
    }
    
    const updateLogo = async(e) =>{
        const {target:{files}} = e
        const file = files[0]
        const storage = getStorage();
        const profileLogRef = ref(storage, `profiles/${user.uid}`);
        const result = await uploadBytes(profileLogRef, file)
        const profileUrl = await getDownloadURL(result.ref);
        setProfileImg(profileUrl)
        await updateProfile(user, {
            photoURL: profileUrl
        })
        // const storageRef = ref(storage, 'some-child');
    }
    const getUserPosts = () =>{
        const q = query(collection(db, "posts"), where("uid", "==", user.uid), orderBy('date','desc'), limit(1));
        onSnapshot(q, (querySnapshot) => {
            console.log('querySnapshot'  , querySnapshot)
            const postArr = querySnapshot.docs.map((doc) => {
                return (
                    {
                        ...doc.data(),
                        id:doc.id
                    }
                )
            });
            // console.log(postArr)
            setPosts(postArr)
        });
    }
    useEffect(()=>{
        user.photoURL.includes('firebase') && setProfileImg(user.photoURL)
        getUserPosts();
    },[])

    console.log(posts)
    return(
        <>
            <div className="profile">
                <div>
                    <img src={profileImg} alt="log" />
                    <h3>{user.displayName}</h3>
                </div>
                <input type="file" className="hidden" accept="image/*" id="profile"
                onChange={updateLogo}></input>
                <label htmlFor="profile">update profile</label>
                <button onClick={onLogoutClick}>Logout</button>
            </div>
            
            <hr/>
            <h3>My Post List</h3>
            <ul className="postlist">
                {
                    posts.map(item=>(
                        <Post key={item.id} postObj={item} isOwener={true}></Post>                    
                    ))

                }
            </ul>
        </>
    )
}
export default Profile