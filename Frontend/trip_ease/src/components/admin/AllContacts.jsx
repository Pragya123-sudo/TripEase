import React from 'react'
import AdminHeader from '../admin/AdminHeader'
import axios from 'axios'
import { useState,useEffect } from 'react'
import ContactDetail from './ContactDetail'
function AllContacts() {
    const APIURL="http://localhost:9090/admin/allContacts"
    
    const [contactdata,setContactData]=useState([{}])
    useEffect(()=>{
        const fetchData=async()=>{
            try{
                const serverResponse=await axios.get(APIURL)
                console.log(serverResponse.data);
                setContactData(serverResponse.data)//update the contactdata state variable
            }
            catch(error)
            {
                console.log(error);
            }
        }
        fetchData()
    },[])
    //function for delete contact
    const deleteContact=async(id)=>{
        // alert(id)
        const DELETEAPIURL=`http://localhost:9090/admin/deleteContact/${id}`
        try{
            const serverResponse=await axios.delete(DELETEAPIURL)
            console.log(serverResponse.data);
            const updatedArray=contactdata.filter((cobj)=>{
                return cobj.id!=id
            })
            setContactData(updatedArray)//modify state variable value
        }
        catch(error){
            console.log(error);
            
        }
    }
  return (
    <>
        <AdminHeader/>
        {/* <h1 style={{textAlign:"center"}}>All contact queries of Tripease users</h1> */}
        <ContactDetail contactArray={contactdata} 
                        deleteById={deleteContact}/>
    </>
  )
}

export default AllContacts