import React from 'react'
import AdminHeader from '../admin/AdminHeader'
import axios from 'axios'
import { useState,useEffect } from 'react'
import FeedDetail from './FeedDetail'
function AllFeedbacks() {
    const APIURL="http://localhost:9090/admin/allFeedbacks"
            const [feeddata,setFeedData]=useState([{}])
            useEffect(()=>{
                const fetchData=async()=>{
                    try{
                        const serverResponse=await axios.get(APIURL)
                        console.log(serverResponse.data);
                        setFeedData(serverResponse.data)//update the contactdata state variable
                    }
                    catch(error)
                    {
                        console.log(error);
                    }
                }
                fetchData()
            },[])
            //function for delete feedback
                const deleteFeedback=async(id)=>{
                    // alert(id)
                    const DELETEAPIURL=`http://localhost:9090/admin/deleteFeedback/${id}`
                    try{
                        const serverResponse=await axios.delete(DELETEAPIURL)
                        console.log(serverResponse.data);
                        const updatedArray=feeddata.filter((cobj)=>{
                            return cobj.id!=id
                        })
                        setFeedData(updatedArray)//modify state variable value
                    }
                    catch(error){
                        console.log(error);
                        
                    }
                }
  return (
    <>
        <AdminHeader/>
        {/* <h1 style={{textAlign:"center"}}>All user feedbacks</h1> */}
        <FeedDetail feedArray={feeddata} deleteById={deleteFeedback}/>
    </>
  )
}

export default AllFeedbacks