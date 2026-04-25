import React from 'react'
import Header from "../common/Header";
import Footer from "../common/Footer";
import { Link } from "react-router-dom";
import '../../css/user_reg.css'
import { useState } from "react";
import Swal from 'sweetalert2'
import axios from "axios";

function UserReg() {

  const APIURL = "http://localhost:9090/user/registration"

  const [data, setData] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",
    city: ""
  })

  const [validate, setValidate] = useState(false)

  const fetchData = (e) => {

    const { name, value } = e.target

    const alphaRegex = /^[A-Za-z\s]*$/
    const numberRegex = /^[0-9]*$/

    // Name validation
    if (name === "name") {
      if (!alphaRegex.test(value)) {
        Swal.fire({
          title: "Format Error!",
          text: "Only alphabets allowed in name",
          icon: "error"
        })
        return
      }
    }

    // Phone validation
    if (name === "phone") {
      if (!numberRegex.test(value) || value.length > 10) {
        Swal.fire({
          title: "Format Error!",
          text: "Phone must contain only digits and max 10 numbers",
          icon: "error"
        })
        return
      }
    }

    setData({ ...data, [name]: value })
  }

  const submitForm = async (e) => {

    e.preventDefault()

    const form = e.currentTarget

    if (!form.checkValidity()) {
      e.stopPropagation()
    }

    setValidate(true)

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

    // Email validation
    if (!emailRegex.test(data.email)) {
      Swal.fire({
        title: "Invalid Email",
        text: "Enter a valid email like example@gmail.com",
        icon: "error"
      })
      return
    }

    // Phone validation
    if (data.phone.length !== 10) {
      Swal.fire({
        title: "Invalid Phone",
        text: "Phone number must be exactly 10 digits",
        icon: "error"
      })
      return
    }

    try {

      const serverResponse = await axios.post(APIURL, data)

      Swal.fire({
        title: "Registration Status",
        text: serverResponse.data,
        icon: "success"
      })

      setData({
        email: "",
        password: "",
        name: "",
        phone: "",
        city: ""
      })

      setValidate(false)

    }
    catch (error) {

      console.log(error)

      Swal.fire({
        title: "Error",
        text: "Registration Failed",
        icon: "error"
      })
    }
  }

  //code to check email existance
  const checkEmail = async (email) => {
  if (!email) return;
  const APIURLCheckEmail = `http://localhost:9090/user/checkEmail/${email}`;
  try {
    const serverResponse = await axios.get(APIURLCheckEmail);
    if (serverResponse.data === 'exists') {
      Swal.fire({
        title: "Email Already Exists ❌",
        text: `${email} is already registered. Please use another email.`,
        icon: "warning",
        confirmButtonText: "OK"
      });
      setData({ ...data, email: "" });
    }
  } catch (err) {
    console.log(err);
  }
};

  return (
    <>
      <Header />

      <div className='userreg-container'>
        <div className='userreg-card'>

          <div className='userreg-image'>
            <img
              src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff"
              alt="Travel Planning"
            />
          </div>

          <div className='userreg-form'>
            <h2 className="form-title">Create Your TripEase Account ✈</h2>

            <p className="form-subtitle">
              Start your journey with us and explore the world effortlessly.
            </p>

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
                  placeholder="Enter your email"
                  required
                  name='email'
                  value={data.email}
                  onChange={fetchData}
                  id='email'
                  onBlur={()=>{checkEmail(data.email)}}
                />

                <div className="invalid-feedback">
                  Valid Email Required.
                </div>
              </div>

              {/* Password */}

              <div className="mb-3">
                <label className="form-label">Password</label>

                <input
                  type="password"
                  className="form-control custom-input"
                  placeholder="Enter password"
                  required
                  name='password'
                  value={data.password}
                  onChange={fetchData}
                />

                <div className="invalid-feedback">
                  Password Required.
                </div>
              </div>

              {/* Name */}

              <div className="mb-3">
                <label className="form-label">Full Name</label>

                <input
                  type="text"
                  className="form-control custom-input"
                  placeholder="Enter your full name"
                  required
                  name="name"
                  value={data.name}
                  onChange={fetchData}
                />

                <div className="invalid-feedback">
                  Name Required.
                </div>
              </div>

              {/* Phone */}

              <div className="mb-3">
                <label className="form-label">Phone Number</label>

                <input
                  type="tel"
                  className="form-control custom-input"
                  placeholder="Enter 10 digit phone number"
                  required
                  maxLength="10"
                  name='phone'
                  value={data.phone}
                  onChange={fetchData}
                />

                <div className="invalid-feedback">
                  Phone Required.
                </div>
              </div>

              {/* City */}

              <div className='mb-3'>
                <label className='form-label'>Select City</label>

                <select
                  className="form-select custom-input"
                  name='city'
                  required
                  value={data.city}
                  onChange={fetchData}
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

                <div className="invalid-feedback">
                  City Required.
                </div>
              </div>

              <button type="submit" className="btn register-btn w-100">
                Create Account
              </button>

              <p className="login-text">
                Already have an account? <Link to="/userLogin">Login</Link>
              </p>

            </form>

          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default UserReg