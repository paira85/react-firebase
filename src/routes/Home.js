
import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, addDoc , getDocs , serverTimestamp , query, where, onSnapshot,orderBy} from "firebase/firestore"; 
import Post from "../components/Post";

import { getStorage, ref , uploadString  , getDownloadURL  } from "firebase/storage";
import {v4 as uuidv4} from 'uuid'

const Home = ( {userObj} ) =>{
    const [post , setPost ] = useState()
    const [posts, setPosts] = useState([])
    //이미지
    const [attachment , setAttachment] = useState();

    //버키  업로드
    const storage = getStorage();
    let attachmentUrl = '';
    // const getPosts = async() =>{
    //     const querySnapshot = await getDocs(collection(db, "posts"));
    //     querySnapshot.forEach((doc) => {
    //         // console.log(doc.data());
    //         const postObj = {
    //             ...doc.data(),
    //             id:doc.id
    //         }
    //         setPosts((prev)=> [postObj , ...prev])
    //     });
    // }

 
    const onChange = (e) =>{
        const {target:{value}} = e;
        setPost(value)
    }
    const onSubmit = async(e) =>{
        e.preventDefault()
        
        const storageRef = ref(storage, `${userObj.uid}/${uuidv4()}`);
        const makePost = async(url) =>{
            try{
                const docRef = await addDoc(collection(db, "posts"), {
                    content:post,
                    date: serverTimestamp(),
                    uid:userObj.uid,
                    attachmentUrl:url,
                    name:userObj.displayName
                });
                setAttachment('')
                setPost('')
                myform.reset()
            }catch(e){
                console.error('error' , encodeURIComponent)
            }
        }

        if(attachment){
            // Data URL string
            uploadString(storageRef, attachment, 'data_url').then(async(snapshot) => {
                console.log('Uploaded a data_url string!');
                attachmentUrl = await getDownloadURL(storageRef);
                makePost(attachmentUrl)
            });
        }else{
            makePost(attachmentUrl)
        }
      
    }
    
    let myform = document.querySelector('form')
    useEffect((e) => {
        // getPosts() 
        const q = query(collection(db, "posts"),orderBy('date'));
        onSnapshot(q, (querySnapshot) => {
            console.log('querySnapshot'  , querySnapshot)
            // const postArr = querySnapshot.docs.map((doc) => (
            //     {
            //         ...doc.data(),
            //         id:doc.id
            //     }
            // ));
            const postArr = querySnapshot.docs.map((doc) => {
                return (
                    {
                        ...doc.data(),
                        id:doc.id
                    }
                )
            });
            setPosts(postArr)
        });
    },[])

    console.log('posts' , posts)

    const onFileChange = (e) =>{
        // const thefile = e.target.files[0]
        const {target:{files}} = e
        const thefile = files[0]
        console.log('e' ,thefile)

        if (thefile.size > 2 * 1024 * 1024){
            alert("2MB 바이트 이상 이미지는 업로드 불가합니다.");
            myform.reset()
            
        }else{

            const reader = new FileReader();
            reader.onloadend = (e) =>{
                // console.log(e)
                const {target:{result}} = e
                setAttachment(result)
            }
    
            if (thefile) {
                reader.readAsDataURL(thefile);
            }        
        }
    }

    const onClearFile = (e)=>{
        setAttachment(null) 
    }

    return(
        <>
        <span>Home</span>
        <div>
            <form onSubmit={onSubmit}>
                <p>
                <input type="text" name="" value={post} placeholder="새 포스트를 입력하세요" 
                    onChange={onChange} required/>
                <input type="file" accept="image/*" onChange={onFileChange} />
                </p>
                {
                    attachment && (
                        <>
                        <img src={attachment} width="100px" alt="" />
                        <button type="button" onClick={onClearFile}>업로드 취소</button>
                        </>
                    )
                }
                <p>
                    <button type="submit">입력</button>
                </p>
            </form>
        </div>
        <hr/>
        <h3>Post List</h3>
        <ul className="postlist">
            {
                posts.map(item=>(
                    <Post key={item.id} postObj={item} isOwener={item.uid === userObj.uid}></Post>                    
                ))

            }
        </ul>
        </>
    )
}

export default Home;