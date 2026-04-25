import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import AdminHeader from '../admin/AdminHeader'
import {useRef} from 'react'
import Swal from 'sweetalert2'
function ProfileUpload() {
    const fileRef=useRef(null)
    const navigate = useNavigate()
    const UPLOADURL = "http://localhost:9090/admin/uploadPic"

    const [profilePic, setProfilePic] = useState(null)
    const email = localStorage.getItem("adminEmail")

    const [profileData, setProfileData] = useState({
        email: email,
        description: ""
    })

    const fetchData = (e) => {

        const { name, value, files, type } = e.target
        

        const maxSize=2*1024*1024//2KB
        if (type === "file") {
            const file=files[0]
            if(file.size>maxSize)
            {
                // alert("File size must be less than 2Mb")
                Swal.fire({
                          title: "File Size Issue",
                          text: "Size Should less than 2 Mb",
                          icon: "warning",
                          timer: 4500,
                          showConfirmButton: false
                        })
                fileRef.current.value=""
                setProfilePic(null)
                return
            }
            else{
                setProfilePic(files[0])
            }
            const allowedTypes= ["image/png","image/jpeg","image/jpg","image/webp"];
            if(!allowedTypes.includes(file.type))
            {
                // alert("Only PNG JPG WEBP extension are allowed")
                Swal.fire({
                          title: "File Type Issue",
                          text: "Type Should be PNG JPEG JPG WEBP",
                          icon: "warning",
                          timer: 4500,
                          showConfirmButton: false
                        })
                fileRef.current.value=""
                setProfilePic(null)
                return;
            }
            setProfilePic(files[0])

        } else {
            setProfileData({ ...profileData, [name]: value })
        }
    }


    const submitForm = async (e) => {

        e.preventDefault()

        const formData = new FormData()

        formData.append(
            "profileImageDetail",
            new Blob([JSON.stringify(profileData)], { type: 'application/json' })
        )

        formData.append("imageFile", profilePic)

        try {

            const serverResponse = await axios.post(UPLOADURL, formData)

            navigate("/adminDashBoard", {
                state: { imageURL: serverResponse.data.imageURL }
            })

        }
        catch (err) {
            console.log(err)
        }
    }

    return (
        <>
            <AdminHeader />

            <div className="d-flex justify-content-center align-items-center" style={{marginTop:"100px"}}>

                <div className="card shadow-lg p-4" style={{ width: "450px", borderRadius: "15px" }}>

                    <h3 className="text-center mb-4 text-dark">
                        Upload Profile Picture
                    </h3>

                    <form onSubmit={submitForm}>

                        <div className="mb-3">
                            <label className="form-label fw-bold">
                                Select Image
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                name="profilePic"
                                className="form-control"
                                onChange={fetchData}
                                required
                                ref={fileRef}
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-bold">
                                Description
                            </label>

                            <textarea
                                name="description"
                                className="form-control"
                                rows="4"
                                required
                                placeholder="Write something about your profile..."
                                onChange={fetchData}
                                value={profileData.description}
                            />
                        </div>

                        <div className="d-flex justify-content-center">
                            <button className="btn btn-dark px-4">
                                Upload Image
                            </button>
                        </div>

                    </form>

                </div>

            </div>
        </>
    )
}

export default ProfileUpload