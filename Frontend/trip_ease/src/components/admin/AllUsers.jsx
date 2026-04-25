import React from 'react'
import AdminHeader from '../admin/AdminHeader'
import axios from 'axios'
import { useState,useEffect } from 'react'
import UserDetail from './UserDetail'
function AllUsers() {
    const APIURL="http://localhost:9090/admin/allUsers"
        const [userdata,setUserData]=useState([{}])
        useEffect(()=>{
            const fetchData=async()=>{
                try{
                    const serverResponse=await axios.get(APIURL)
                    console.log(serverResponse.data);
                    setUserData(serverResponse.data)//update the contactdata state variable
                }
                catch(error)
                {
                    console.log(error);
                }
            }
            fetchData()
        },[])
  return (
    <>
        <AdminHeader/>
        {/* <h1 style={{textAlign:"center"}}>All registered users of Tripease</h1> */}
        <UserDetail userArray={userdata} />
    </>
  )
}

export default AllUsers