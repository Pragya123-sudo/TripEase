import React, { useEffect, useState } from 'react'
import axios from 'axios'
import CompanyHeader from '../company/CompanyHeader'
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { useNavigate } from 'react-router-dom'

function CompanyEditProfile() {

    const navigate = useNavigate()

    const email = localStorage.getItem("companyEmail")

    const APIURL = `http://localhost:9090/company/companyProfile/${email}`
    const EDITAPIURL = `http://localhost:9090/company/editProfile/${email}`

    const [companyData, setCompanyData] = useState({
        name: "",
        phone: "",
        city: "",
        address: ""
    })

    // Fetch company data
    useEffect(() => {

        const fetchData = async () => {
            try {

                const res = await axios.get(APIURL)

                setCompanyData({
                    name: res.data.name || "",
                    phone: res.data.phone || "",
                    city: res.data.city || "",
                    address: res.data.address || ""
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

        // Company name → only letters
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

        setCompanyData({
            ...companyData,
            [name]: value
        })
    }


    // Submit form
    const submitData = async (e) => {

        e.preventDefault()

        if (!companyData.name.trim()) {
            toast.error("Company name cannot be empty")
            return
        }

        if (companyData.phone.length !== 10) {
            toast.error("Phone number must be exactly 10 digits")
            return
        }

        if (!companyData.city) {
            toast.error("Please select a city")
            return
        }

        if (!companyData.address.trim()) {
            toast.error("Address cannot be empty")
            return
        }

        try {

            await axios.put(EDITAPIURL, companyData)

            toast.success("Company Profile Updated Successfully")

            setTimeout(() => {
                navigate("/companydashboard")
            }, 3000)

        } catch (error) {

            console.log(error)
            toast.error("Update failed")

        }

    }


    return (
        <>
            <CompanyHeader />

            <ToastContainer position="top-center" autoClose={3000} />

            <div
                style={{
                    marginLeft: "80px",
                    minHeight: "100vh",
                    background: "linear-gradient(120deg,#f0f9ff,#e0f2fe)",
                    padding: "60px"
                }}
            >

                <div className="container d-flex justify-content-center align-items-center">

                    <div
                        className="shadow-lg"
                        style={{
                            width: "540px",
                            borderRadius: "16px",
                            background: "white"
                        }}
                    >

                        {/* Header */}

                        <div
                            style={{
                                background: "linear-gradient(90deg,#0ea5e9,#2563eb)",
                                padding: "22px",
                                color: "white",
                                borderTopLeftRadius: "16px",
                                borderTopRightRadius: "16px"
                            }}
                        >

                            <h4 className="text-center fw-bold mb-0">
                                <i className="fa-solid fa-building me-2"></i>
                                Company Edit Profile
                            </h4>

                        </div>


                        <div className="p-4">

                            <form onSubmit={submitData}>

                                {/* Company Name */}

                                <div className="mb-4">

                                    <label className="form-label fw-semibold">
                                        Owner Name
                                    </label>

                                    <div className="input-group">

                                        <span className="input-group-text bg-light">
                                            <i className="fa fa-building"></i>
                                        </span>

                                        <input
                                            type="text"
                                            name="name"
                                            value={companyData.name}
                                            onChange={fillData}
                                            className="form-control form-control-lg"
                                            placeholder="Enter company name"
                                            required
                                        />

                                    </div>

                                </div>


                                {/* Phone */}

                                <div className="mb-4">

                                    <label className="form-label fw-semibold">
                                        Phone Number
                                    </label>

                                    <div className="input-group">

                                        <span className="input-group-text bg-light">
                                            <i className="fa fa-phone"></i>
                                        </span>

                                        <input
                                            type="tel"
                                            name="phone"
                                            value={companyData.phone}
                                            onChange={fillData}
                                            maxLength="10"
                                            className="form-control form-control-lg"
                                            placeholder="Enter 10 digit phone number"
                                            required
                                        />

                                    </div>

                                </div>


                                {/* City */}

                                <div className="mb-4">

                                    <label className="form-label fw-semibold">
                                        Select City
                                    </label>

                                    <div className="input-group">

                                        <span className="input-group-text bg-light">
                                            <i className="fa fa-city"></i>
                                        </span>

                                        <select
                                            name="city"
                                            value={companyData.city}
                                            onChange={fillData}
                                            className="form-select form-select-lg"
                                            required
                                        >

                                            <option value="">Choose City</option>
                                            <option value="Lucknow">Lucknow</option>
                                            <option value="Delhi">Delhi</option>
                                            <option value="Mumbai">Mumbai</option>
                                            <option value="Kolkata">Kolkata</option>
                                            <option value="Chennai">Chennai</option>
                                            <option value="Bangalore">Bangalore</option>
                                            <option value="Hyderabad">Hyderabad</option>
                                            <option value="Prayagraj">Prayagraj</option>
                                            <option value="Shimla">Shimla</option>
                                            <option value="Udaipur">Udaipur</option>
                                            <option value="Jaipur">Jaipur</option>
                                            <option value="Varanasi">Varanasi</option>
                                            <option value="Kanpur">Kanpur</option>
                                            <option value="Agra">Agra</option>

                                        </select>

                                    </div>

                                </div>


                                {/* Address */}

                                <div className="mb-4">

                                    <label className="form-label fw-semibold">
                                        Company Address
                                    </label>

                                    <div className="input-group">

                                        <span className="input-group-text bg-light">
                                            <i className="fa fa-location-dot"></i>
                                        </span>

                                        <textarea
                                            name="address"
                                            value={companyData.address}
                                            onChange={fillData}
                                            className="form-control"
                                            rows="3"
                                            placeholder="Enter company address"
                                            required
                                        />

                                    </div>

                                </div>


                                {/* Button */}

                                <div className="d-grid mt-4">

                                    <button
                                        className="btn btn-lg"
                                        style={{
                                            background: "linear-gradient(90deg,#0ea5e9,#2563eb)",
                                            color: "white",
                                            fontWeight: "600",
                                            borderRadius: "10px",
                                            letterSpacing: "0.5px"
                                        }}
                                    >

                                        <i className="fa-solid fa-floppy-disk me-2"></i>
                                        Update Profile

                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </>
    )
}

export default CompanyEditProfile