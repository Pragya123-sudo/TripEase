import React, { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import UserHeader from "../user/UserHeader";
import Swal from "sweetalert2";

function BookTrips() {

  const { tripId, plannerEmail } = useParams(); 
  const email = localStorage.getItem("userEmail");
  const APIURL = "http://localhost:9090/user/bookTrip";

  const [data, setData] = useState({
    tripId: tripId,           
    plannerEmail: plannerEmail, 
    userEmail: email,   
    userName: "",
    whatsappNo: "",
    totalPerson: "",
    userMessage: ""
  });

  const handleChange = (e) => {

    const { name, value } = e.target;

    const alphaRegex = /^[A-Za-z\s]*$/;
    const numberRegex = /^[0-9]*$/;

    // Name validation
    if (name === "userName" && !alphaRegex.test(value)) {
      Swal.fire({
        title: "Invalid Name",
        text: "Only alphabets are allowed",
        icon: "error"
      });
      return;
    }

    // Phone validation
    if (name === "whatsappNo" && !numberRegex.test(value)) {
      Swal.fire({
        title: "Invalid Phone",
        text: "Only digits are allowed",
        icon: "error"
      });
      return;
    }

    // Max 10 digits
    if (name === "whatsappNo" && value.length > 10) {
      return;
    }

    setData({ ...data, [name]: value });
  };

  const submitForm = async (e) => {
    e.preventDefault();

    // Check login
    if (!data.userEmail) {
      Swal.fire({
        title: "Login Required",
        text: "Please login first!",
        icon: "warning"
      });
      return;
    }

    // Empty field check
    if (!data.userName || !data.whatsappNo || !data.totalPerson || !data.userMessage) {
      Swal.fire({
        title: "Missing Fields",
        text: "All fields are required!",
        icon: "warning"
      });
      return;
    }

    // Phone validation
    if (data.whatsappNo.length !== 10) {
      Swal.fire({
        title: "Invalid Phone",
        text: "Phone number must be exactly 10 digits",
        icon: "error"
      });
      return;
    }

    // Person validation
    if (parseInt(data.totalPerson) <= 0) {
      Swal.fire({
        title: "Invalid Persons",
        text: "Total persons must be greater than 0",
        icon: "error"
      });
      return;
    }

    const sendData = {
      tripId: parseInt(data.tripId),
      plannerEmail: data.plannerEmail,
      userEmail: data.userEmail,
      userName: data.userName,
      whatsappNo: data.whatsappNo,
      totalPerson: parseInt(data.totalPerson),
      userMessage: data.userMessage,
      plannerResponse: "",
      bookingStatus: "pending",
      bookingRequestDate: new Date().toISOString() 
    };

    try {

      const res = await axios.post(APIURL, sendData);

      Swal.fire({
        title: "Booking Successful 🎉",
        text: res.data,
        icon: "success"
      });

      setData({
        ...data,
        userName: "",
        whatsappNo: "",
        totalPerson: "",
        userMessage: ""
      });

    } catch (error) {

      console.log("ERROR:", error.response?.data || error);

      Swal.fire({
        title: "Error ❌",
        text: "Something went wrong!",
        icon: "error"
      });
    }
  };

  return (
    <>
      <UserHeader />

      <div className="contact-wrapper">

        <h3 className="contact-heading">
          Book your dream trip with ease 🌍✈️
        </h3>

        <div className="contact-container shadow-lg">

          {/* Left Image */}
          <div className="contact-left">
            <img
              src="https://plus.unsplash.com/premium_photo-1677343210638-5d3ce6ddbf85?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHJhdmVsfGVufDB8fDB8fHww"
              alt="Trip Booking"
            />
          </div>

          {/* Right Form */}
          <div className="contact-right">
            <h4 className="form-title">
              Confirm Your Booking
            </h4>

            <form onSubmit={submitForm}>

              <div className="mb-3">
                <label className="form-label fw-semibold">Trip ID</label>
                <input className="form-control custom-input" value={data.tripId} readOnly />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Planner Email</label>
                <input className="form-control custom-input" value={data.plannerEmail} readOnly />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Your Email</label>
                <input className="form-control custom-input" value={data.userEmail} readOnly />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Full Name</label>
                <input
                  className="form-control custom-input"
                  name="userName"
                  placeholder="Enter your name"
                  value={data.userName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">WhatsApp Number</label>
                <input
                  className="form-control custom-input"
                  name="whatsappNo"
                  placeholder="Enter WhatsApp number"
                  value={data.whatsappNo}
                  onChange={handleChange}
                  maxLength="10"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Total Persons</label>
                <input
                  type="text"
                  className="form-control custom-input"
                  name="totalPerson"
                  placeholder="Enter number of persons"
                  value={data.totalPerson}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Message</label>
                <textarea
                  className="form-control custom-input"
                  rows="3"
                  placeholder="Any special request..."
                  name="userMessage"
                  value={data.userMessage}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button className="btn contact-btn w-100">
                Book Now ❤️
              </button>

            </form>
          </div>
        </div>

      </div>
    </>
  );
}

export default BookTrips;