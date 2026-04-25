import React, { useEffect, useState } from 'react'
import axios from 'axios'
import AdminHeader from '../admin/AdminHeader'
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { useNavigate } from 'react-router-dom'

function AdminEditProfile() {

    const navigate = useNavigate()

    const email = localStorage.getItem("adminEmail")

    const APIURL = `http://localhost:9090/admin/adminProfile/${email}`
    const EDITAPIURL = `http://localhost:9090/admin/editProfile/${email}`

    const [admindata, setAdminData] = useState({
        name: "",
        phone: ""
    })

    // Fetch admin data
    useEffect(() => {

        const fetchData = async () => {
            try {

                const res = await axios.get(APIURL)

                setAdminData({
                    name: res.data.name || "",
                    phone: res.data.phone || ""
                })

            } catch (error) {
                console.log(error)
            }
        }

        fetchData()

    }, [])

    // Input validation
    const fillData = (e) => {

        const { name, value } = e.target

        // Name → only letters and spaces
        if (name === "name") {
            if (!/^[a-zA-Z\s]*$/.test(value)) {
                return
            }
        }

        // Phone → only numbers and max 10 digits
        if (name === "phone") {
            if (!/^[0-9]*$/.test(value) || value.length > 10) {
                return
            }
        }

        setAdminData({
            ...admindata,
            [name]: value
        })

    }

    // Submit form
    const submitData = async (e) => {

        e.preventDefault()

        if (!admindata.name.trim()) {
            toast.error("Name cannot be empty")
            return
        }

        if (admindata.phone.length !== 10) {
            toast.error("Phone number must be exactly 10 digits")
            return
        }

        try {

            await axios.put(EDITAPIURL, admindata)

            toast.success("Profile Updated Successfully")

            setTimeout(() => {
                navigate("/admindashboard")
            }, 3000)

        } catch (error) {

            console.log(error)
            toast.error("Update failed")

        }

    }

    return (
        <>
            <AdminHeader />

            <ToastContainer position="top-center" autoClose={3000} />

            <div
                style={{
                    marginLeft: "80px",
                    minHeight: "100vh",
                    background: "#f8fafc",
                    padding: "50px"
                }}
            >

                <div className="container d-flex justify-content-center align-items-center">

                    <div
                        className="card border-0 shadow"
                        style={{
                            width: "480px",
                            borderRadius: "15px"
                        }}
                    >

                        {/* Header */}
                        <div
                            style={{
                                background: "linear-gradient(90deg,#2563eb,#3b82f6)",
                                color: "white",
                                padding: "20px",
                                borderTopLeftRadius: "15px",
                                borderTopRightRadius: "15px"
                            }}
                        >
                            <h4 className="text-center mb-0 fw-bold">
                                <i className="fa-solid fa-user-shield me-2"></i>
                                Admin Edit Profile
                            </h4>
                        </div>

                        <div className="card-body p-4">

                            <form onSubmit={submitData}>

                                {/* Name */}
                                <div className="mb-4">

                                    <label className="form-label fw-semibold">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={admindata.name}
                                        onChange={fillData}
                                        className="form-control form-control-lg"
                                        placeholder="Enter your full name"
                                        style={{ borderRadius: "10px" }}
                                        required
                                    />

                                </div>

                                {/* Phone */}
                                <div className="mb-4">

                                    <label className="form-label fw-semibold">
                                        Phone Number
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={admindata.phone}
                                        onChange={fillData}
                                        maxLength="10"
                                        className="form-control form-control-lg"
                                        placeholder="Enter 10 digit phone number"
                                        style={{ borderRadius: "10px" }}
                                        required
                                    />

                                </div>

                                {/* Button */}
                                <div className="d-grid mt-3">

                                    <button
                                        className="btn btn-lg"
                                        style={{
                                            background: "linear-gradient(90deg,#2563eb,#3b82f6)",
                                            color: "white",
                                            borderRadius: "10px",
                                            fontWeight: "600",
                                            letterSpacing: "0.5px"
                                        }}
                                    >

                                        <i className="fa-solid fa-pen-to-square me-2"></i>
                                        Update Profile

                                    </button>

                                </div>

                            </form>

                            {/* Info Box */}
                            <div
                                className="mt-4 text-center"
                                style={{
                                    background: "#f1f5f9",
                                    padding: "12px",
                                    borderRadius: "8px",
                                    fontSize: "14px"
                                }}
                            >

                                <i className="fa-solid fa-shield-halved me-2 text-primary"></i>
                                Administrator access enabled

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </>
    )
}

export default AdminEditProfile