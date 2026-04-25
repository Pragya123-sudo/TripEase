import React, { useState } from 'react'
import Header from "../common/Header";
import Footer from "../common/Footer";
import axios from "axios";
import "../../css/admin_login.css";
import { useNavigate } from 'react-router-dom'
import Swal from "sweetalert2";

function AdminLogin() {

  const navigate = useNavigate()
  const APIURL = "http://localhost:9090/admin/adminLogin"

  const [data, setData] = useState({
    email: "",
    password: ""
  })

  const [validate, setValidate] = useState(false)

  const fetchData = (e) => {
    const { name, value } = e.target
    setData({ ...data, [name]: value })
  }

  const submitForm = async (e) => {

    e.preventDefault()
    const form = e.currentTarget

    if (!form.checkValidity()) {
      e.stopPropagation()
      setValidate(true)
      return
    }

    setValidate(true)

    try {

      const serverResponse = await axios.post(APIURL, data)
      const serverMessage = serverResponse.data

      if (serverMessage === "success") {

        Swal.fire({
          title: "Login Successful",
          text: "Welcome Admin!",
          icon: "success",
          timer: 1500,
          showConfirmButton: false
        })

        localStorage.setItem("adminEmail", data.email)

        setTimeout(() => {
          navigate("/admindashboard")
        }, 1500)

      }
      else {

        Swal.fire({
          title: "Login Failed",
          text: serverMessage,
          icon: "error"
        })

      }

    }

    catch (err) {

      console.log("Login error:", err)

      Swal.fire({
        title: "Server Error",
        text: "Unable to connect to server",
        icon: "error"
      })

    }

  }

  return (
    <>
      <Header />

      <div className="admin-wrapper">

        <div className="admin-card shadow-lg">

          {/* Left Section */}
          <div className="admin-left">
            <img src="/tourist.png" alt="Admin Login" />
            <h3>Admin Panel</h3>
            <p>Secure access to manage bookings, users and travel services.</p>
          </div>

          {/* Right Section */}
          <div className="admin-right">

            <h2 className="text-center mb-4">Admin Sign In</h2>

            <form
              noValidate
              onSubmit={submitForm}
              className={`needs-validation ${validate ? 'was-validated' : ''}`}
            >

              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control custom-input"
                  placeholder="Enter admin email"
                  required
                  name="email"
                  value={data.email}
                  onChange={fetchData}
                />
                <div className="invalid-feedback">
                  Email Required.
                </div>
              </div>

              {/* Password */}
              <div className="mb-4">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control custom-input"
                  placeholder="Enter admin password"
                  required
                  name="password"
                  value={data.password}
                  onChange={fetchData}
                />
                <div className="invalid-feedback">
                  Password Required.
                </div>
              </div>

              <button type="submit" className="btn custom-btn w-100">
                Sign In
              </button>

              <p className="text-center mt-3 small-text">
                Admin Access Only
              </p>

            </form>

          </div>

        </div>

      </div>

      <Footer />
    </>
  )
}

export default AdminLogin